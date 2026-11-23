import { ProjectStatusType } from '@enums/project.enums.js'
import { Document, Types } from 'mongoose'

import { ILocalizedText } from './localizedText.interface.js'

// export interface IKeyList {
//   description: ILocalizedText
//   units: string[]
// }

export interface ICaseStudyResult {
  value: string | ILocalizedText
  description?: ILocalizedText
}

export interface IProject extends Document {
  title: ILocalizedText
  subTitle: ILocalizedText
  main_image_url?: string
  client_id?: Types.ObjectId
  project_manager?: string | ILocalizedText
  second_image_url?: string
  overview?: ILocalizedText
  // technology_stack: string[]
  case_study_results: ICaseStudyResult[]
  team_members: Types.ObjectId[]
  status: ProjectStatusType
  url_deployment?: string
  location?: string | ILocalizedText
  start_work?: Date
  end_work?: Date
  createdAt: Date
  updatedAt: Date
}
