export interface User{
    _id?:string;
    name:string;
    email:string;

}
export interface RegisterUserDuo{
    name:string;
    email:string;
    passowrd:string;

}
export interface LoginUserDto{
    email:string;
    password:string;
}
