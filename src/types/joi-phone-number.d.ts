declare module 'joi-phone-number' {
  import { Root, Extension } from 'joi'

  function JoiPhoneNumber(joi: Root): Extension

  export = JoiPhoneNumber
}
