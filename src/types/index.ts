export interface AppUser {
  id: string
  name: string
  email: string
  role: 'admin' | 'user'
}

export interface ContactFormValues {
  name: string
  email: string
  message: string
}
