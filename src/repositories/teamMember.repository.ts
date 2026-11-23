import TeamMember from '@models/teamMember.model.js'

import { ITeamMember } from '@interfaces/teamMember.interface.js'
import { clearEmail } from '@utils/clearEmail.js'
import { findList, ListOptions } from '@utils/listing.js'

const populateTeamMemberData = <T>(query: any): Promise<T> => {
  return query.populate('role_id').populate('technologies_used')
}

const getTeamMemberById = async (id: string): Promise<ITeamMember | null> => {
  return await populateTeamMemberData(TeamMember.findById(id))
}

const getAllTeamMembers = async (
  options: ListOptions = { filter: {} }
): Promise<ITeamMember[]> => {
  return await populateTeamMemberData(findList(TeamMember, options))
}

const createTeamMember = async (
  teamMember: Partial<ITeamMember>
): Promise<ITeamMember> => {
  const newTeamMember = await TeamMember.create(teamMember)
  return newTeamMember
}

const updateTeamMemberById = async (
  id: string,
  teamMember: Partial<ITeamMember>
): Promise<ITeamMember | null> => {
  const updatedTeamMember = TeamMember.findByIdAndUpdate(
    id,
    clearEmail(teamMember),
    {
      new: true,
      runValidators: true
    }
  )
  return await populateTeamMemberData(updatedTeamMember)
}

const deleteTeamMemberById = async (
  id: string
): Promise<ITeamMember | null> => {
  const deletedTeamMember = await TeamMember.findByIdAndDelete(id)
  return deletedTeamMember
}

export default {
  getTeamMemberById,
  getAllTeamMembers,
  createTeamMember,
  updateTeamMemberById,
  deleteTeamMemberById
}
