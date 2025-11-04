export interface FormData{
    name:string,
    email:string,
    password:string,
    confirmPass:string,
    gender: string,
}

export interface FormProps {
  onSubmit: (data: FormData) => void;
}
