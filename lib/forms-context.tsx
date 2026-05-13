
// "use client"

// import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

// export type FormFieldType = "text" | "email" | "tel" | "textarea" | "select" | "checkbox" | "radio" | "number" | "date"

// export interface FormField {
//   id: string
//   type: FormFieldType
//   label: string
//   placeholder?: string
//   required: boolean
//   options?: string[] // For select, radio, checkbox
//   validation?: {
//     minLength?: number
//     maxLength?: number
//     pattern?: string
//     min?: number
//     max?: number
//   }
// }

// export interface Form {
//   id: string
//   title: string
//   description?: string
//   fields: FormField[]
//   createdAt: string
//   updatedAt: string
//   isActive: boolean
// }

// export interface FormSubmission {
//   id: string
//   formId: string
//   formTitle: string
//   data: Record<string, any>
//   submittedAt: string
// }

// interface FormsContextType {
//   forms: Form[]
//   submissions: FormSubmission[]
//   addForm: (form: Omit<Form, "id" | "createdAt" | "updatedAt">) => void
//   updateForm: (id: string, form: Partial<Form>) => void
//   deleteForm: (id: string) => void
//   getForm: (id: string) => Form | undefined
//   submitForm: (formId: string, data: Record<string, any>) => void
//   getFormSubmissions: (formId: string) => FormSubmission[]
// }

// const FormsContext = createContext<FormsContextType | undefined>(undefined)

// export function FormsProvider({ children }: { children: ReactNode }) {
//   const [forms, setForms] = useState<Form[]>([])
//   const [submissions, setSubmissions] = useState<FormSubmission[]>([])
//   const [isInitialized, setIsInitialized] = useState(false)

//   // Load forms from localStorage on mount
//   useEffect(() => {
//     const storedForms = localStorage.getItem("mgf-forms")
//     const storedSubmissions = localStorage.getItem("mgf-form-submissions")

//     if (storedForms) {
//       setForms(JSON.parse(storedForms))
//     } else {
//       import("./sample-forms").then(({ sampleForms }) => {
//         setForms(sampleForms)
//         localStorage.setItem("mgf-forms", JSON.stringify(sampleForms))
//       })
//     }

//     if (storedSubmissions) {
//       setSubmissions(JSON.parse(storedSubmissions))
//     }

//     setIsInitialized(true)
//   }, [])

//   // Save forms to localStorage whenever they change
//   useEffect(() => {
//     if (isInitialized && forms.length > 0) {
//       localStorage.setItem("mgf-forms", JSON.stringify(forms))
//     }
//   }, [forms, isInitialized])

//   // Save submissions to localStorage whenever they change
//   useEffect(() => {
//     if (submissions.length > 0) {
//       localStorage.setItem("mgf-form-submissions", JSON.stringify(submissions))
//     }
//   }, [submissions])

//   const addForm = (form: Omit<Form, "id" | "createdAt" | "updatedAt">) => {
//     const newForm: Form = {
//       ...form,
//       id: `form-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
//       createdAt: new Date().toISOString(),
//       updatedAt: new Date().toISOString(),
//     }
//     setForms((prev) => [...prev, newForm])
//   }

//   const updateForm = (id: string, updates: Partial<Form>) => {
//     setForms((prev) =>
//       prev.map((form) => (form.id === id ? { ...form, ...updates, updatedAt: new Date().toISOString() } : form)),
//     )
//   }

//   const deleteForm = (id: string) => {
//     setForms((prev) => prev.filter((form) => form.id !== id))
//     // Also delete related submissions
//     setSubmissions((prev) => prev.filter((sub) => sub.formId !== id))
//   }

//   const getForm = (id: string) => {
//     return forms.find((form) => form.id === id)
//   }

//   const submitForm = (formId: string, data: Record<string, any>) => {
//     const form = getForm(formId)
//     if (!form) return

//     const submission: FormSubmission = {
//       id: `submission-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
//       formId,
//       formTitle: form.title,
//       data,
//       submittedAt: new Date().toISOString(),
//     }
//     setSubmissions((prev) => [...prev, submission])
//   }

//   const getFormSubmissions = (formId: string) => {
//     return submissions.filter((sub) => sub.formId === formId)
//   }

//   return (
//     <FormsContext.Provider
//       value={{
//         forms,
//         submissions,
//         addForm,
//         updateForm,
//         deleteForm,
//         getForm,
//         submitForm,
//         getFormSubmissions,
//       }}
//     >
//       {children}
//     </FormsContext.Provider>
//   )
// }

// export function useForms() {
//   const context = useContext(FormsContext)
//   if (context === undefined) {
//     throw new Error("useForms must be used within a FormsProvider")
//   }
//   return context
// }


"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

export type FormFieldType = "text" | "email" | "tel" | "textarea" | "select" | "checkbox" | "radio" | "number" | "date"

export interface FormField {
  id: string
  type: FormFieldType
  label: string
  placeholder?: string
  required: boolean
  options?: string[] // For select, radio, checkbox
  validation?: {
    minLength?: number
    maxLength?: number
    pattern?: string
    min?: number
    max?: number
  }
}

export interface Form {
  id: string
  title: string
  description?: string
  fields: FormField[]
  createdAt: string
  updatedAt: string
  isActive: boolean
}

export interface FormSubmission {
  id: string
  formId: string
  formTitle: string
  data: Record<string, any>
  submittedAt: string
}

interface FormsContextType {
  forms: Form[]
  submissions: FormSubmission[]
  addForm: (form: Omit<Form, "id" | "createdAt" | "updatedAt">) => void
  updateForm: (id: string, form: Partial<Form>) => void
  deleteForm: (id: string) => void
  getForm: (id: string) => Form | undefined
  submitForm: (formId: string, data: Record<string, any>) => void
  getFormSubmissions: (formId: string) => FormSubmission[]
}

const FormsContext = createContext<FormsContextType | undefined>(undefined)

export function FormsProvider({ children }: { children: ReactNode }) {
  const [forms, setForms] = useState<Form[]>([])
  const [submissions, setSubmissions] = useState<FormSubmission[]>([])
  const [isInitialized, setIsInitialized] = useState(false)

  // Load forms from localStorage on mount
  useEffect(() => {
    const storedForms = localStorage.getItem("mgf-forms")
    const storedSubmissions = localStorage.getItem("mgf-form-submissions")

    if (storedForms) {
      setForms(JSON.parse(storedForms))
    } else {
      import("./sample-forms").then(({ sampleForms }) => {
        setForms(sampleForms)
        localStorage.setItem("mgf-forms", JSON.stringify(sampleForms))
      })
    }

    if (storedSubmissions) {
      setSubmissions(JSON.parse(storedSubmissions))
    }

    setIsInitialized(true)
  }, [])

  // Save forms to localStorage whenever they change
  useEffect(() => {
    if (isInitialized && forms.length > 0) {
      localStorage.setItem("mgf-forms", JSON.stringify(forms))
    }
  }, [forms, isInitialized])

  // Save submissions to localStorage whenever they change
  useEffect(() => {
    if (submissions.length > 0) {
      localStorage.setItem("mgf-form-submissions", JSON.stringify(submissions))
    }
  }, [submissions])

  const addForm = (form: Omit<Form, "id" | "createdAt" | "updatedAt">) => {
    const newForm: Form = {
      ...form,
      id: `form-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    setForms((prev) => [...prev, newForm])
  }

  const updateForm = (id: string, updates: Partial<Form>) => {
    setForms((prev) =>
      prev.map((form) => (form.id === id ? { ...form, ...updates, updatedAt: new Date().toISOString() } : form)),
    )
  }

  const deleteForm = (id: string) => {
    setForms((prev) => prev.filter((form) => form.id !== id))
    // Also delete related submissions
    setSubmissions((prev) => prev.filter((sub) => sub.formId !== id))
  }

  const getForm = (id: string) => {
    return forms.find((form) => form.id === id)
  }

  const submitForm = (formId: string, data: Record<string, any>) => {
    const form = getForm(formId)
    if (!form) return

    const submission: FormSubmission = {
      id: `submission-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      formId,
      formTitle: form.title,
      data,
      submittedAt: new Date().toISOString(),
    }
    setSubmissions((prev) => [...prev, submission])
  }

  const getFormSubmissions = (formId: string) => {
    return submissions.filter((sub) => sub.formId === formId)
  }

  return (
    <FormsContext.Provider
      value={{
        forms,
        submissions,
        addForm,
        updateForm,
        deleteForm,
        getForm,
        submitForm,
        getFormSubmissions,
      }}
    >
      {children}
    </FormsContext.Provider>
  )
}

export function useForms() {
  const context = useContext(FormsContext)
  if (context === undefined) {
    throw new Error("useForms must be used within a FormsProvider")
  }
  return context
}

