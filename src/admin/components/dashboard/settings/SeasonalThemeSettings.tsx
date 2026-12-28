import { useEffect, useState } from 'react';
import {
  Badge,
  Box,
  Card,
  Divider,
  Group,
  Radio,
  SegmentedControl,
  Select,
  SimpleGrid,
  Stack,
  Switch,
  Text,
  TextInput,
  ThemeIcon,
  Title
} from '@mantine/core';
import {
  IconCheck,
  IconEye,
  IconEyeOff,
  IconPhoto,
  IconRefresh,
  IconSnowflake,
  IconSun
} from '@tabler/icons-react';
import { useAppTheme } from '@hooks/use-app-theme';
import { CommonButton } from '@components/common/button/CommonButton';
import { useCustomToast } from '@utils/common/toast';
import { getErrorMessage } from '@utils/common/get-error-message';
import SkeletonLoader from '@components/common/loaders/SkeletonLoader';
import { useGetSeasonalTheme } from '@hooks/queries/useCommonQueries';
import { useUpdateSeasonalTheme } from '@hooks/mutations/useAdminMutations';
import {
  DEFAULT_SEASONAL_THEME,
  SEASONAL_LOGO_PATH,
  SeasonalThemeConfig,
  SnowIntensity,
  getDefaultBannerText
} from '@interfaces/seasonal-theme';
import {
  FestiveLightsGarland,
  SnowfallCanvas,
  WinterBanner,
  WinterLandscapeDivider
} from '@components/common/seasonal';

type ModeOption = 'default' | 'winter-snow';

const LOGO_OPTIONS = [
  {
    value: '/logosnow.png',
    label: 'Winter & Snow Logo',
    description:
      'Festive SRYTAL logo with Santa hat, snow caps, and waving snowman'
  },
  {
    value: '/logo.jpg',
    label: 'Standard Logo',
    description: 'Original SRYTAL brand logo paired with winter page animations'
  }
];

const BANNER_PRESETS = [
  "Season's Greetings & Happy New Year",
  'Merry Christmas & Happy New Year!',
  'Warm Winter Wishes from SRYTAL'
];

const normalizeLogoSelection = (logo?: string | null): string => {
  const matched = LOGO_OPTIONS.some(item => item.value === logo);
  return matched && logo ? logo : SEASONAL_LOGO_PATH;
};

const SeasonalThemeSettings = () => {
  const { themeConfig } = useAppTheme();
  const { showSuccessToast, showErrorToast } = useCustomToast();

  const { data: savedConfig, isLoading } = useGetSeasonalTheme();
  const updateMutation = useUpdateSeasonalTheme();

  const [draft, setDraft] = useState<SeasonalThemeConfig>(
    DEFAULT_SEASONAL_THEME
  );
  const [hasChanges, setHasChanges] = useState(false);

  useEffect(() => {
    if (savedConfig) {
      const normalizedLogo = normalizeLogoSelection(savedConfig.seasonalLogo);
      setDraft({
        ...DEFAULT_SEASONAL_THEME,
        ...savedConfig,
        seasonalLogo: normalizedLogo
      });
      setHasChanges(false);
    }
  }, [savedConfig]);

  const patchDraft = (partial: Partial<SeasonalThemeConfig>) => {
    setDraft(prev => ({ ...prev, ...partial }));
    setHasChanges(true);
  };

  const selectedMode: ModeOption = draft.enabled ? 'winter-snow' : 'default';
  const selectedLogo = normalizeLogoSelection(draft.seasonalLogo);
  const selectedLogoOption = LOGO_OPTIONS.find(
    item => item.value === selectedLogo
  );

  const handleModeChange = (value: string) => {
    patchDraft({ enabled: value === 'winter-snow' });
  };

  const handleLogoChange = (value: string | null) => {
    patchDraft({
      seasonalLogo: normalizeLogoSelection(value)
    });
  };

  const handleReset = () => {
    setDraft({
      ...DEFAULT_SEASONAL_THEME,
      enabled: false,
      seasonalLogo: SEASONAL_LOGO_PATH
    });
    setHasChanges(true);
  };

  const handleSave = () => {
    updateMutation.mutate(
      {
        enabled: draft.enabled,
        theme: 'winter-snow',
        intensity: draft.intensity,
        showSnowfall: draft.showSnowfall,
        showSnowman: draft.showSnowman,
        showLights: draft.showLights,
        showBanner: draft.showBanner,
        showFrost: draft.showFrost,
        bannerText: draft.bannerText.trim(),
        seasonalLogo: selectedLogo
      },
      {
        onSuccess: () => {
          setHasChanges(false);
          showSuccessToast(
            draft.enabled
              ? 'Seasonal theme published! All visitors now see the winter look and logo.'
              : 'Reverted to the classic theme and standard brand logo.'
          );
        },
        onError: err => {
          showErrorToast(
            getErrorMessage(
              err,
              'Unable to save theme settings. Please try again.'
            )
          );
        }
      }
    );
  };

  if (isLoading) {
    return <SkeletonLoader type='form' />;
  }

  const lastUpdatedText = savedConfig?.updatedAt
    ? new Date(savedConfig.updatedAt).toLocaleString()
    : null;

  return (
    <Stack gap='lg'>
      <Group justify='space-between' align='flex-start' wrap='wrap' gap='sm'>
        <Stack gap={2}>
          <Group gap='xs'>
            <Title order={3}>Seasonal Theme &amp; Branding</Title>
            <Badge
              size='sm'
              variant='light'
              color={draft.enabled ? 'cyan' : 'gray'}
              leftSection={
                draft.enabled ? (
                  <IconSnowflake size={12} />
                ) : (
                  <IconSun size={12} />
                )
              }
            >
              {draft.enabled ? 'Winter Theme Live' : 'Standard Look'}
            </Badge>
          </Group>
          <Text size='sm' c='dimmed'>
            Switch your website into a seasonal winter experience with snowfall,
            animated snowmen, and festive lighting. Changes apply immediately
            for every visitor across your site and portals.
          </Text>
        </Stack>

        {lastUpdatedText && (
          <Text size='xs' c='dimmed'>
            Last updated: {lastUpdatedText}
          </Text>
        )}
      </Group>

      <Card withBorder radius='md' p='md'>
        <Text fw={600} size='sm' mb='sm'>
          Website Display Mode
        </Text>
        <Radio.Group value={selectedMode} onChange={handleModeChange}>
          <SimpleGrid cols={{ base: 1, sm: 2 }} spacing='md'>
            <Box
              component='label'
              p='md'
              style={{
                borderRadius: 12,
                cursor: 'pointer',
                border: `2px solid ${
                  selectedMode === 'default'
                    ? themeConfig.button.color
                    : themeConfig.borderColor
                }`,
                backgroundColor:
                  selectedMode === 'default'
                    ? `${themeConfig.button.color}12`
                    : 'transparent',
                transition: 'all 0.2s ease'
              }}
            >
              <Group wrap='nowrap' align='flex-start' gap='sm'>
                <Radio value='default' mt={2} />
                <Box style={{ flex: 1, minWidth: 0 }}>
                  <Group gap='xs' mb={4}>
                    <ThemeIcon
                      size='sm'
                      radius='md'
                      variant='light'
                      color='gray'
                    >
                      <IconSun size={14} />
                    </ThemeIcon>
                    <Text fw={600} size='sm'>
                      Classic / Default
                    </Text>
                  </Group>
                  <Text size='xs' c='dimmed'>
                    Standard website design and everyday corporate logo with no
                    seasonal animations.
                  </Text>
                </Box>
              </Group>
            </Box>

            <Box
              component='label'
              p='md'
              style={{
                borderRadius: 12,
                cursor: 'pointer',
                border: `2px solid ${
                  selectedMode === 'winter-snow'
                    ? '#38bdf8'
                    : themeConfig.borderColor
                }`,
                backgroundColor:
                  selectedMode === 'winter-snow'
                    ? 'rgba(56, 189, 248, 0.10)'
                    : 'transparent',
                transition: 'all 0.2s ease'
              }}
            >
              <Group wrap='nowrap' align='flex-start' gap='sm'>
                <Radio value='winter-snow' color='cyan' mt={2} />
                <Box style={{ flex: 1, minWidth: 0 }}>
                  <Group gap='xs' mb={4}>
                    <ThemeIcon
                      size='sm'
                      radius='md'
                      variant='light'
                      color='cyan'
                    >
                      <IconSnowflake size={14} />
                    </ThemeIcon>
                    <Text fw={600} size='sm'>
                      Winter Snow &amp; Festive
                    </Text>
                    <Badge size='xs' color='violet' variant='light'>
                      Seasonal
                    </Badge>
                  </Group>
                  <Text size='xs' c='dimmed'>
                    Turns on gentle snowfall, waving snowmen, warm fairy lights,
                    and your selected seasonal logo everywhere.
                  </Text>
                </Box>
              </Group>
            </Box>
          </SimpleGrid>
        </Radio.Group>
      </Card>

      <Card withBorder radius='md' p='md'>
        <Group justify='space-between' mb='sm' wrap='wrap' gap='xs'>
          <Group gap='xs'>
            <IconEye size={17} color='#38bdf8' />
            <Text fw={600} size='sm'>
              Live Home Page Preview
            </Text>
          </Group>
          <Text size='xs' c='dimmed'>
            {draft.enabled
              ? 'Previewing how visitors see your homepage right now'
              : 'Select Winter Snow & Festive above to preview'}
          </Text>
        </Group>

        <Box
          style={{
            position: 'relative',
            borderRadius: 14,
            overflow: 'hidden',
            minHeight: 320,
            backgroundImage: draft.enabled
              ? 'linear-gradient(180deg, rgba(2,6,23,0.42) 0%, rgba(15,23,42,0.58) 55%, rgba(2,6,23,0.92) 100%), url(/wal2.jpg)'
              : 'linear-gradient(180deg, #020617 0%, #0f172a 55%, #111827 100%)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            border: '1px solid rgba(186, 230, 253, 0.25)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between'
          }}
        >
          {draft.enabled && draft.showSnowfall && (
            <SnowfallCanvas
              intensity={draft.intensity}
              contained
              interactive={false}
              zIndex={3}
            />
          )}

          {draft.enabled && draft.showFrost && (
            <div
              className='seasonal-aurora-overlay pointer-events-none'
              style={{ position: 'absolute', inset: 0, zIndex: 1 }}
            />
          )}

          {draft.enabled && draft.showLights && (
            <Box style={{ position: 'relative', zIndex: 4 }}>
              <FestiveLightsGarland compact />
            </Box>
          )}

          <Stack
            align='center'
            justify='center'
            gap='sm'
            px='md'
            py={draft.enabled && draft.showLights ? 'sm' : 'xl'}
            style={{ position: 'relative', zIndex: 4, flex: 1 }}
          >
            <img
              src={draft.enabled ? selectedLogo : '/logo.jpg'}
              alt='Preview Logo'
              className={draft.enabled ? 'seasonal-logo-glow' : undefined}
              style={{
                height: 54,
                maxWidth: '85%',
                objectFit: 'contain',
                borderRadius: 10,
                backgroundColor: draft.enabled ? '#000000' : 'transparent',
                padding: 0
              }}
            />

            {draft.enabled && draft.showBanner && (
              <WinterBanner text={draft.bannerText} dismissible={false} />
            )}

            <Text
              size='xs'
              ta='center'
              fw={700}
              style={{ color: '#f8fafc', maxWidth: 420 }}
            >
              Empowering Businesses with Innovative Technology Solutions
            </Text>
          </Stack>

          {draft.enabled && (
            <Box style={{ position: 'relative', zIndex: 2 }}>
              <WinterLandscapeDivider showSnowman={draft.showSnowman} compact />
            </Box>
          )}
        </Box>
      </Card>

      <SimpleGrid cols={{ base: 1, md: 2 }} spacing='md'>
        <Card withBorder radius='md' p='md'>
          <Stack gap='md'>
            <Text fw={600} size='sm'>
              Snow &amp; Decorative Elements
            </Text>

            <Box>
              <Group justify='space-between' mb={8} wrap='nowrap'>
                <Text size='xs' fw={500}>
                  Snowfall Animation
                </Text>
                <Badge
                  size='xs'
                  variant='light'
                  color={draft.enabled && draft.showSnowfall ? 'cyan' : 'gray'}
                >
                  {draft.showSnowfall ? 'Visible' : 'Hidden'}
                </Badge>
              </Group>

              <Radio.Group
                value={draft.showSnowfall ? 'show' : 'hide'}
                onChange={v => patchDraft({ showSnowfall: v === 'show' })}
              >
                <SimpleGrid cols={2} spacing='xs'>
                  <Box
                    component='label'
                    p='sm'
                    style={{
                      borderRadius: 10,
                      cursor: draft.enabled ? 'pointer' : 'not-allowed',
                      opacity: draft.enabled ? 1 : 0.55,
                      border: `1.5px solid ${
                        draft.showSnowfall && draft.enabled
                          ? '#38bdf8'
                          : themeConfig.borderColor
                      }`,
                      backgroundColor:
                        draft.showSnowfall && draft.enabled
                          ? 'rgba(56, 189, 248, 0.12)'
                          : 'transparent',
                      boxShadow:
                        draft.showSnowfall && draft.enabled
                          ? '0 0 18px -6px rgba(56, 189, 248, 0.5)'
                          : 'none',
                      transition: 'all 0.25s cubic-bezier(0.22, 1, 0.36, 1)'
                    }}
                  >
                    <Group wrap='nowrap' gap='xs' align='center'>
                      <Radio
                        value='show'
                        color='cyan'
                        size='xs'
                        disabled={!draft.enabled}
                      />
                      <IconSnowflake
                        size={15}
                        color={
                          draft.showSnowfall && draft.enabled
                            ? '#38bdf8'
                            : themeConfig.color
                        }
                        className={
                          draft.showSnowfall && draft.enabled
                            ? 'animate-spin'
                            : undefined
                        }
                        style={{
                          animationDuration: '8s',
                          flexShrink: 0,
                          opacity: draft.showSnowfall ? 1 : 0.65
                        }}
                      />
                      <Box style={{ minWidth: 0 }}>
                        <Text size='xs' fw={600} lh={1.2}>
                          Show
                        </Text>
                        <Text size='10px' c='dimmed' truncate>
                          Falling snow
                        </Text>
                      </Box>
                    </Group>
                  </Box>

                  <Box
                    component='label'
                    p='sm'
                    style={{
                      borderRadius: 10,
                      cursor: draft.enabled ? 'pointer' : 'not-allowed',
                      opacity: draft.enabled ? 1 : 0.55,
                      border: `1.5px solid ${
                        !draft.showSnowfall && draft.enabled
                          ? themeConfig.button.color
                          : themeConfig.borderColor
                      }`,
                      backgroundColor:
                        !draft.showSnowfall && draft.enabled
                          ? `${themeConfig.button.color}18`
                          : 'transparent',
                      transition: 'all 0.25s cubic-bezier(0.22, 1, 0.36, 1)'
                    }}
                  >
                    <Group wrap='nowrap' gap='xs' align='center'>
                      <Radio value='hide' size='xs' disabled={!draft.enabled} />
                      <IconEyeOff
                        size={15}
                        style={{
                          flexShrink: 0,
                          opacity: !draft.showSnowfall ? 1 : 0.6
                        }}
                      />
                      <Box style={{ minWidth: 0 }}>
                        <Text size='xs' fw={600} lh={1.2}>
                          Hide
                        </Text>
                        <Text size='10px' c='dimmed' truncate>
                          No snowfall
                        </Text>
                      </Box>
                    </Group>
                  </Box>
                </SimpleGrid>
              </Radio.Group>
            </Box>

            <Box
              style={{
                display: 'grid',
                gridTemplateRows: draft.showSnowfall ? '1fr' : '0fr',
                opacity: draft.showSnowfall ? 1 : 0,
                transition:
                  'grid-template-rows 0.28s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.22s ease'
              }}
            >
              <Box style={{ overflow: 'hidden' }}>
                <Text size='xs' fw={500} mb={6} pt={2}>
                  Snowfall Intensity
                </Text>
                <SegmentedControl
                  fullWidth
                  disabled={!draft.enabled || !draft.showSnowfall}
                  value={draft.intensity}
                  onChange={v => patchDraft({ intensity: v as SnowIntensity })}
                  data={[
                    { value: 'light', label: 'Light' },
                    { value: 'medium', label: 'Medium' },
                    { value: 'heavy', label: 'Heavy' }
                  ]}
                />
              </Box>
            </Box>

            <Divider />

            <Switch
              label='Waving Snowmen & Winter Village'
              description='Displays animated snowmen in the footer landscape and corner greeting'
              checked={draft.showSnowman}
              disabled={!draft.enabled}
              onChange={e =>
                patchDraft({ showSnowman: e.currentTarget.checked })
              }
              color='cyan'
            />

            <Switch
              label='Twinkling Fairy Lights Garland'
              description='Warm winter lights draped cleanly across the top of the home page'
              checked={draft.showLights}
              disabled={!draft.enabled}
              onChange={e =>
                patchDraft({ showLights: e.currentTarget.checked })
              }
              color='cyan'
            />

            <Switch
              label='Holiday & New Year Greeting Banner'
              description='Displays a frosted greeting pill cleanly above the hero headline'
              checked={draft.showBanner}
              disabled={!draft.enabled}
              onChange={e =>
                patchDraft({ showBanner: e.currentTarget.checked })
              }
              color='cyan'
            />

            <Switch
              label='Aurora & Frost Atmosphere'
              description='Subtle moonlit winter glow and frosted card highlights'
              checked={draft.showFrost}
              disabled={!draft.enabled}
              onChange={e => patchDraft({ showFrost: e.currentTarget.checked })}
              color='cyan'
            />
          </Stack>
        </Card>

        <Card withBorder radius='md' p='md'>
          <Stack gap='md'>
            <Text fw={600} size='sm'>
              Greeting Text &amp; Global Logo
            </Text>

            <TextInput
              label='Greeting Banner Message'
              placeholder={getDefaultBannerText()}
              description='Leave blank to automatically welcome visitors for the upcoming New Year'
              value={draft.bannerText}
              disabled={!draft.enabled || !draft.showBanner}
              maxLength={140}
              onChange={e => patchDraft({ bannerText: e.currentTarget.value })}
            />

            <Group gap='xs' wrap='wrap'>
              {BANNER_PRESETS.map(preset => (
                <Badge
                  key={preset}
                  variant='outline'
                  color='cyan'
                  style={{
                    cursor:
                      draft.enabled && draft.showBanner
                        ? 'pointer'
                        : 'not-allowed',
                    opacity: draft.enabled && draft.showBanner ? 1 : 0.5,
                    textTransform: 'none'
                  }}
                  onClick={() => {
                    if (draft.enabled && draft.showBanner) {
                      patchDraft({ bannerText: preset });
                    }
                  }}
                >
                  {preset}
                </Badge>
              ))}
            </Group>

            <Divider />

            <Select
              label='Application Logo'
              description='Applied across Header, Footer, Login & Sidebars when Winter theme is active'
              leftSection={<IconPhoto size={15} />}
              data={LOGO_OPTIONS.map(item => ({
                value: item.value,
                label: item.label
              }))}
              value={selectedLogo}
              disabled={!draft.enabled}
              onChange={handleLogoChange}
              allowDeselect={false}
            />

            <Box
              p='sm'
              style={{
                borderRadius: 12,
                border: `1px solid ${
                  draft.enabled
                    ? 'rgba(56, 189, 248, 0.45)'
                    : themeConfig.borderColor
                }`,
                background: '#000000'
              }}
            >
              <Box
                py='xs'
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  minHeight: 88
                }}
              >
                <img
                  src={selectedLogo}
                  alt={selectedLogoOption?.label || 'Selected logo'}
                  className={draft.enabled ? 'seasonal-logo-glow' : undefined}
                  style={{
                    maxHeight: 82,
                    maxWidth: '100%',
                    objectFit: 'contain',
                    borderRadius: 8
                  }}
                />
              </Box>
              <Group justify='space-between' mt={6} wrap='nowrap' gap='xs'>
                <Text size='xs' fw={600} truncate style={{ color: '#e2e8f0' }}>
                  {selectedLogoOption?.label}
                </Text>
                <Badge
                  size='xs'
                  color={draft.enabled ? 'cyan' : 'gray'}
                  variant='light'
                >
                  {draft.enabled ? 'Selected' : 'Inactive'}
                </Badge>
              </Group>
              {selectedLogoOption?.description && (
                <Text size='xs' mt={2} style={{ color: '#94a3b8' }}>
                  {selectedLogoOption.description}
                </Text>
              )}
            </Box>
          </Stack>
        </Card>
      </SimpleGrid>

      {/* Actions */}
      <Group justify='space-between' wrap='wrap' gap='sm'>
        <CommonButton
          variant='subtle'
          leftSection={<IconRefresh size={16} />}
          onClick={handleReset}
          disabled={updateMutation.isPending}
        >
          Reset to Default
        </CommonButton>

        <Group gap='sm'>
          {hasChanges && (
            <Badge color='yellow' variant='light'>
              Unsaved changes
            </Badge>
          )}
          <CommonButton
            leftSection={<IconCheck size={16} />}
            loading={updateMutation.isPending}
            disabled={updateMutation.isPending}
            onClick={handleSave}
          >
            Save Changes
          </CommonButton>
        </Group>
      </Group>
    </Stack>
  );
};

export default SeasonalThemeSettings;
