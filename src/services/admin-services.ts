import { AddEmployeeForm } from '@forms/add-employee';
import { EmployeeUpdateForm } from '@forms/update-employee';
import { AddPackageForm } from '@forms/add-package';
import { PackageUpdateForm } from '@forms/update-package';
import moment from 'moment';
import { apiClient } from '@utils/api-client';
import {
  AdminAssignment,
  AdminAssignmentDetail,
  AssignedCourseForEmployee
} from '@interfaces/course-assignment';
import { ProgrammingLanguage } from '@interfaces/programming-language';
import { SeasonalThemeConfig } from '@interfaces/seasonal-theme';
import { sortCourseContent } from '@utils/common/course-order';

export const registerEmployee = async (employeeDetails: AddEmployeeForm) => {
  const token = localStorage.getItem('token');

  try {
    if (!token) {
      throw 'Not authorized to access';
    }
    const response = await apiClient.post(
      '/admin/registerEmployeeByAdmin',
      employeeDetails,
      { headers: { auth_token: token } }
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const registerPackage = async (packageDetails: AddPackageForm) => {
  const token = localStorage.getItem('token');
  try {
    if (!token) {
      throw 'Not authorized to access';
    }
    const response = await apiClient.post(
      '/admin/addPackageByAdmin',
      {
        ...packageDetails,
        startDate: moment(packageDetails.startDate).format('YYYY-MM-DD'),
        endDate: moment(packageDetails.endDate).format('YYYY-MM-DD')
      },
      { headers: { Auth_token: `Bearer ${token}` } }
    );

    return response.data;
  } catch (error) {
    throw error;
  }
};

export const updateEmployeeDetailsByAdmin = async (
  employeeDetails: EmployeeUpdateForm
) => {
  const adminToken = localStorage.getItem('adminToken');
  try {
    const response = await apiClient.put(
      '/admin/updateEmployeeDetailsByAdmin',
      employeeDetails,
      { headers: { auth_token: adminToken } }
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const updatePackageByAdmin = async (
  packageId: string,
  packageDetails: PackageUpdateForm
) => {
  const adminToken = localStorage.getItem('adminToken');
  try {
    const response = await apiClient.put(
      '/admin/updatePackageByAdmin',
      {
        id: packageId,
        detailsToUpdate: {
          ...packageDetails,
          startDate: moment(packageDetails.startDate).format('YYYY-MM-DD'),
          endDate: moment(packageDetails.endDate).format('YYYY-MM-DD')
        }
      },
      { headers: { auth_token: `Bearer ${adminToken}` } }
    );

    return response.data;
  } catch (error) {
    throw error;
  }
};

export const handlePasswordResetByAdmin = async (id: string) => {
  const token = localStorage.getItem('token');
  try {
    const response = await apiClient.post(
      '/admin/employeePasswordResetByAdmin',
      { employeeId: id },
      {
        headers: { auth_token: token }
      }
    );

    return response.data;
  } catch (error) {
    throw error;
  }
};

export const deleteEmployeeByAdmin = async (data: {
  id: string;
  confirmDelete: boolean;
}) => {
  const token = localStorage.getItem('token');
  try {
    const response = await apiClient.post(
      '/admin/deleteEmployeeByAdmin',
      data,
      {
        headers: { auth_token: token }
      }
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const deletePackageByAdmin = async (id: string, hardDelete: boolean) => {
  const token = localStorage.getItem('token');
  try {
    const response = await apiClient.delete(
      `/admin/deletePackageByAdmin/${id}`,
      {
        headers: { auth_token: token },
        data: { confirmDelete: hardDelete }
      }
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const deleteTaskByAdmin = async (
  taskId: string,
  hardDelete: boolean
) => {
  const token = localStorage.getItem('token');
  try {
    const response = await apiClient.delete(
      `/admin/deleteTaskByAdmin/${taskId}`,
      {
        headers: { auth_token: `Bearer ${token}` },
        data: { confirmDelete: hardDelete }
      }
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const deleteEmployeePackagesByAdmin = async (
  employeeId: string,
  packageId: string
) => {
  const token = localStorage.getItem('token');
  try {
    const response = await apiClient.delete(
      '/admin/deleteEmployeePackagesByAdmin',
      {
        headers: { auth_token: `Bearer ${token}` },
        data: {
          employeeId,
          packageId
        }
      }
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const deleteEmployeeTasksByAdmin = async (
  employeeId: string,
  packageId: string,
  taskId: string
) => {
  const token = localStorage.getItem('token');
  try {
    const response = await apiClient.delete(
      '/admin/deleteEmployeeTaskByAdmin',
      {
        headers: { auth_token: `Bearer ${token}` },
        data: {
          employeeId,
          packageId,
          taskId
        }
      }
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const deletePoolCandidatesByAdmin = async (data: {
  candidateId: string;
  confirmDelete: boolean;
}) => {
  const token = localStorage.getItem('token');
  try {
    const response = await apiClient.delete(
      `/admin/deletePoolCandidatesByAdmin/${data.candidateId}`,
      {
        headers: { auth_token: token },
        data: { confirmDelete: data.confirmDelete }
      }
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const deletePoolCompanyByAdmin = async (data: {
  companyId: string;
  confirmDelete: boolean;
}) => {
  const token = localStorage.getItem('token');
  try {
    const response = await apiClient.delete(
      `/admin/deletePoolCompanyByAdmin/${data.companyId}`,
      {
        headers: { auth_token: token },
        data: { confirmDelete: data.confirmDelete }
      }
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getEmployeeDetailsByAdmin = async (id: string) => {
  const adminToken = localStorage.getItem('adminToken');
  try {
    const response = await apiClient.get(
      `/admin/getEmployeeDetailsByAdmin/${id}`,
      {
        headers: { auth_token: adminToken }
      }
    );
    return response.data.userDetails;
  } catch (error) {
    throw error;
  }
};

export const getAllEmployeeDetailsByAdmin = async () => {
  const token = localStorage.getItem('token');
  try {
    if (!token) {
      throw 'Not authorized to access';
    }
    const response = await apiClient('/admin/getAllEmployeeDetailsByAdmin', {
      headers: { auth_token: token }
    });
    return response.data.usersList;
  } catch (error) {
    throw error;
  }
};

export const getDashboardStatsByAdmin = async () => {
  const token = localStorage.getItem('token');
  try {
    if (!token) {
      throw 'Not authorized to access';
    }
    const response = await apiClient('/admin/getDashboardStatsByAdmin', {
      headers: { auth_token: token }
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getAllPackagesByAdmin = async () => {
  const token = localStorage.getItem('token');
  try {
    if (!token) {
      throw 'Not authorized to access';
    }
    const response = await apiClient('/admin/getAllPackagesByAdmin', {
      headers: { auth_token: `Bearer ${token}` }
    });
    return response.data.packagesList;
  } catch (error) {
    throw error;
  }
};

export const getPackageDetailsByAdmin = async (packageId: string) => {
  const token = localStorage.getItem('token');
  try {
    if (!token) {
      throw 'Not authorized to access';
    }
    const response = await apiClient.get(
      `/admin/getPackageDetailsByAdmin/${packageId}`,
      {
        headers: { auth_token: token }
      }
    );
    return response.data.packageDetails;
  } catch (error) {
    throw error;
  }
};

export const getEmployeePackagesByAdmin = async (employeeId: string) => {
  const token = localStorage.getItem('token');
  try {
    if (!token) {
      throw 'Not authorized to access';
    }
    const response = await apiClient.get(
      `/admin/getEmployeePackagesByAdmin/${employeeId}`,
      {
        headers: { auth_token: token }
      }
    );

    if (!response.data.employeePackageDetails.length) {
      return [];
    }

    return response.data.employeePackageDetails[0].packages;
  } catch (error) {
    throw error;
  }
};

export const getAllBloodGroupByAdmin = async () => {
  const token = localStorage.getItem('token');
  try {
    if (!token) {
      throw 'Not authorized to access';
    }
    const response = await apiClient('/admin/getAllBloodGroupsByAdmin', {
      headers: { auth_token: token }
    });
    return response.data.bloodGroupList;
  } catch (error) {
    throw error;
  }
};

export const addBloodGroupByAdmin = async (data: { type: string }) => {
  const token = localStorage.getItem('token');
  try {
    const response = await apiClient.post('/admin/addBloodGroupByAdmin', data, {
      headers: { auth_token: token }
    });

    return response.data.bloodGroupList;
  } catch (error) {
    throw error;
  }
};

export const addEmploymentTypeByAdmin = async (data: {
  employmentType: string;
}) => {
  const token = localStorage.getItem('token');
  try {
    const response = await apiClient.post(
      '/admin/addEmploymentTypeByAdmin',
      data,
      {
        headers: { auth_token: token }
      }
    );

    return response.data;
  } catch (error) {
    throw error;
  }
};

export const addEmployeeRoleByAdmin = async (data: { designation: string }) => {
  const token = localStorage.getItem('token');
  try {
    const response = await apiClient.post(
      '/admin/addEmployeeRoleByAdmin',
      data,
      {
        headers: { auth_token: token }
      }
    );

    return response.data;
  } catch (error) {
    throw error;
  }
};

export const addPackagetoEmployeeByAdmin = async (data: any) => {
  const token = localStorage.getItem('token');
  if (!token) {
    throw new Error('Not authorized');
  }
  try {
    const response = await apiClient.post(
      '/admin/addPackagetoEmployeeByAdmin',
      data,
      {
        headers: { auth_token: `Bearer ${token}` }
      }
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const updateBloodGroupByAdmin = async (id: string, type: string) => {
  const token = localStorage.getItem('token');
  try {
    const response = await apiClient.put(
      '/admin/updateBloodGroupByAdmin',
      { id, type },
      {
        headers: { auth_token: token }
      }
    );

    return response.data;
  } catch (error) {
    throw error;
  }
};

export const updateEmployeeRoleByAdmin = async (
  id: string,
  designation: string
) => {
  const token = localStorage.getItem('token');
  try {
    const response = await apiClient.put(
      '/admin/updateEmployeeRoleByAdmin',
      { id, designation },
      {
        headers: { auth_token: token }
      }
    );

    return response.data;
  } catch (error) {
    throw error;
  }
};

export const updateEmploymentTypeByAdmin = async (
  id: string,
  employmentType: string
) => {
  const token = localStorage.getItem('token');
  try {
    const response = await apiClient.put(
      '/admin/updateEmploymentTypeByAdmin',
      { id, employmentType },
      {
        headers: { auth_token: token }
      }
    );

    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getAllEmploymentTypes = async () => {
  const token = localStorage.getItem('token');
  try {
    const response = await apiClient.get(
      '/admin/getAllEmploymentTypesByAdmin',
      { headers: { auth_token: token } }
    );
    return response.data.employmentTypesList;
  } catch (error) {
    throw error;
  }
};

export const addTasksByAdmin = async (packageId: string, title: string) => {
  try {
    const response = await apiClient.post('/admin/addTaskByAdmin', {
      packageId,
      title
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const updateTaskByAdmin = async (id: string, title: string) => {
  const token = localStorage.getItem('token');
  try {
    const response = await apiClient.put(
      '/admin/updateTaskByAdmin',
      { id, title },
      {
        headers: { auth_token: token }
      }
    );

    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getAllEmployeeRoleByAdmin = async () => {
  const token = localStorage.getItem('token');
  try {
    const response = await apiClient.get('/admin/getAllEmployeeRoleByAdmin', {
      headers: { auth_token: token }
    });
    return response.data.employeeRoles;
  } catch (error) {
    throw error;
  }
};

export const getAllApproversByAdmin = async () => {
  const token = localStorage.getItem('token');
  try {
    if (!token) {
      throw 'Not authorized to access';
    }
    const response = await apiClient.get(
      '/admin/getAllEmployeeDetailsByAdmin',
      {
        headers: { auth_token: token }
      }
    );
    return response.data.approvers;
  } catch (error) {
    throw error;
  }
};

export const deleteEmployeeRoleByAdmin = async (id: string) => {
  const token = localStorage.getItem('token');
  try {
    const response = await apiClient.delete(
      `/admin/deleteEmployeeRoleByAdmin/${id}`,
      {
        headers: { auth_token: token }
      }
    );

    return response.data;
  } catch (error) {
    throw error;
  }
};

export const deleteBloodGroupByAdmin = async (id: string) => {
  const token = localStorage.getItem('token');
  try {
    const response = await apiClient.delete(
      `/admin/deleteBloodGroupByAdmin/${id}`,
      {
        headers: { auth_token: token }
      }
    );

    return response.data;
  } catch (error) {
    throw error;
  }
};

export const deleteEmploymentTypeByAdmin = async (id: string) => {
  const token = localStorage.getItem('token');
  try {
    const response = await apiClient.delete(
      `/admin/deleteEmploymentTypeByAdmin/${id}`,
      {
        headers: { auth_token: token }
      }
    );

    return response.data;
  } catch (error) {
    throw error;
  }
};

export const updateEmployeePackageByAdmin = async ({
  employeeId,
  packages
}: {
  employeeId: string;
  packages: {
    packageId: string;
    tasks: { taskId: string; startDate: string }[];
  }[];
}) => {
  const token = localStorage.getItem('token');
  try {
    const response = await apiClient.post(
      '/admin/addPackageToEmployeeByAdmin',
      { employeeId, packages },
      {
        headers: { auth_token: token }
      }
    );

    return response.data;
  } catch (error) {
    throw error;
  }
};
export const previewSalarySlip = async (data: any) => {
  const token = localStorage.getItem('token');
  try {
    const response = await apiClient.post('/admin/previewSalarySlip', data, {
      headers: { auth_token: token }
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const generateSalarySlip = async (data: any) => {
  const token = localStorage.getItem('token');
  try {
    const response = await apiClient.post('/admin/generateSalarySlip', data, {
      headers: { auth_token: token },
      responseType: 'blob'
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getallfeedbackattributesbyadmin = async () => {
  const token = localStorage.getItem('token');
  try {
    if (!token) {
      throw 'Not authorized to access';
    }
    const response = await apiClient('/admin/getallfeedbackattributesbyadmin', {
      headers: { auth_token: token }
    });
    return response.data.data.feedbackAttributeResponse;
  } catch (error) {
    throw error;
  }
};

export const addFeedbackAttributeByAdmin = async (data: { name: string }) => {
  const token = localStorage.getItem('token');
  try {
    const response = await apiClient.post(
      '/admin/addfeedbackattributebyadmin',
      data,
      {
        headers: { auth_token: token }
      }
    );

    return response.data.data;
  } catch (error) {
    throw error;
  }
};

export const updateFeedbackAttributeByAdmin = async (
  id: string,
  name: string
) => {
  const token = localStorage.getItem('token');
  try {
    const response = await apiClient.put(
      '/admin/updatefeedbackattributebyadmin',
      { id, name },
      {
        headers: { auth_token: token }
      }
    );

    return response.data;
  } catch (error) {
    throw error;
  }
};

export const deleteFeedbackAttributeByAdmin = async (id: string) => {
  const token = localStorage.getItem('token');
  try {
    const response = await apiClient.delete(
      `/admin/deletefeedbackattributebyadmin/${id}`,
      {
        headers: { auth_token: token }
      }
    );

    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getAllDepartmentsByAdmin = async () => {
  const token = localStorage.getItem('token');
  try {
    if (!token) {
      throw 'Not authorized to access';
    }

    const response = await apiClient('/admin/getalldepartmentsbyadmin', {
      headers: { auth_token: token }
    });

    return response.data.data.departments;
  } catch (error) {
    throw error;
  }
};
export const addDepartmentByAdmin = async (data: {
  departmentName: string;
}) => {
  const token = localStorage.getItem('token');
  try {
    const response = await apiClient.post('/admin/adddepartmentbyadmin', data, {
      headers: { auth_token: token }
    });
    return response.data.data;
  } catch (error) {
    throw error;
  }
};

export const updateDepartmentByAdmin = async (
  _id: string,
  departmentName: string
) => {
  const token = localStorage.getItem('token');
  try {
    const response = await apiClient.put(
      '/admin/updatedepartmentbyadmin',
      { _id, departmentName },
      {
        headers: { auth_token: token }
      }
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const deleteDepartmentByAdmin = async (id: string) => {
  const token = localStorage.getItem('token');
  try {
    const response = await apiClient.delete(
      `/admin/deletedepartmentbyadmin/${id}`,
      {
        headers: { auth_token: token }
      }
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getAllProgrammingLanguages = async (): Promise<
  ProgrammingLanguage[]
> => {
  const token = localStorage.getItem('token');
  try {
    if (!token) {
      throw 'Not authorized to access';
    }

    const response = await apiClient('/getallprogramminglanguages', {
      headers: { auth_token: token }
    });

    return response.data.data;
  } catch (error) {
    throw error;
  }
};

export const addProgrammingLanguage = async (data: {
  languageName: string;
}) => {
  const token = localStorage.getItem('token');
  try {
    const response = await apiClient.post('/addprogramminglanguage', data, {
      headers: { auth_token: token }
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const updateProgrammingLanguage = async (
  id: string,
  languageName: string
) => {
  const token = localStorage.getItem('token');
  try {
    const response = await apiClient.put(
      '/updateprogramminglanguage',
      { id, languageName },
      {
        headers: { auth_token: token }
      }
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const deleteProgrammingLanguage = async (id: string) => {
  const token = localStorage.getItem('token');
  try {
    const response = await apiClient.delete(
      `/deleteprogramminglanguage/${id}`,
      {
        headers: { auth_token: token }
      }
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

// ── Navigation / Menu Access management ──────────────────────────────────────

export const getNavCatalogByAdmin = async (surface?: string) => {
  const token = localStorage.getItem('token');
  const response = await apiClient.get('/admin/getNavCatalog', {
    params: surface ? { surface } : undefined,
    headers: { auth_token: token }
  });
  return response.data.catalog;
};

export const getNavRoleAccessByAdmin = async (role: string) => {
  const token = localStorage.getItem('token');
  const response = await apiClient.get(`/admin/getNavRoleAccess/${role}`, {
    headers: { auth_token: token }
  });
  return response.data;
};

export const updateNavRoleAccessByAdmin = async (
  role: string,
  navKeys: string[]
) => {
  const token = localStorage.getItem('token');
  const response = await apiClient.put(
    '/admin/updateNavRoleAccess',
    { role, navKeys },
    { headers: { auth_token: token } }
  );
  return response.data;
};

export const getNavUserAccessByAdmin = async (userId: string) => {
  const token = localStorage.getItem('token');
  const response = await apiClient.get(`/admin/getNavUserAccess/${userId}`, {
    headers: { auth_token: token }
  });
  return response.data;
};

export const updateNavUserAccessByAdmin = async (
  userId: string,
  addedKeys: string[],
  removedKeys: string[]
) => {
  const token = localStorage.getItem('token');
  const response = await apiClient.put(
    '/admin/updateNavUserAccess',
    { userId, addedKeys, removedKeys },
    { headers: { auth_token: token } }
  );
  return response.data;
};

export const getAllCoursesByAdmin = async () => {
  try {
    const response = await apiClient.get('/getAllCourses');
    const courses = response.data.courses;
    return Array.isArray(courses)
      ? courses.map(course => sortCourseContent(course))
      : courses;
  } catch (error) {
    throw error;
  }
};

export const getAllActiveCoursesByAdmin = async () => {
  try {
    const response = await apiClient.get('/getAllActiveCourses');
    const courses = response.data.courses;
    return Array.isArray(courses)
      ? courses.map(course => sortCourseContent(course))
      : courses;
  } catch (error) {
    throw error;
  }
};

export const getCourseByIdAdmin = async (id: string) => {
  try {
    const response = await apiClient.get(`/getCourseById/${id}`);
    return sortCourseContent(response.data.coursedata);
  } catch (error) {
    throw error;
  }
};

export const assignCourseToEmployee = async (payload: {
  employeeId: string;
  courseId: string;
  dueDate: string;
}) => {
  try {
    const response = await apiClient.post(
      '/admin/createcourseassignment',
      payload
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getAllCourseAssignments = async (): Promise<AdminAssignment[]> => {
  const response = await apiClient.get('/admin/getallcourseassignments', {
    params: { limit: 100000 }
  });
  return response.data.data;
};

export const fetchAssignedCoursesForEmployee = async (
  userId: string
): Promise<AssignedCourseForEmployee[]> => {
  try {
    const response = await apiClient.get(`/admin/courses/assigned/${userId}`);
    return response.data.data;
  } catch (error) {
    throw error;
  }
};

export const getCourseAssignmentDetails = async (
  courseAssignmentId: string
): Promise<AdminAssignmentDetail> => {
  const response = await apiClient.get(
    `/admin/courses/assignments/${courseAssignmentId}/details`
  );
  return response.data.data;
};

export const updateCourseAssignmentDueDate = async (
  courseAssignmentId: string,
  dueDate: string
) => {
  const response = await apiClient.put(
    `/admin/courses/assignments/${courseAssignmentId}/duedate`,
    { dueDate }
  );
  return response.data;
};

export const unassignCourse = async (courseAssignmentId: string) => {
  const response = await apiClient.delete(
    `/admin/deletecourseassignment/${courseAssignmentId}`
  );
  return response.data;
};

export const updateSeasonalThemeByAdmin = async (
  payload: Omit<SeasonalThemeConfig, 'scope' | 'createdAt' | 'updatedAt'>
): Promise<{
  success: boolean;
  message: string;
  seasonalTheme: SeasonalThemeConfig;
}> => {
  const response = await apiClient.put('/admin/updateSeasonalTheme', payload);
  return response.data;
};
