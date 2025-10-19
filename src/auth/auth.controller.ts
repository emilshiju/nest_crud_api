import { Controller, Post } from "@nestjs/common";
import { AuthService } from "./auth.service";

@Controller('auth')
export class AuthController{
    constructor(private authService:AuthService){}

    @Post('signup')
    signup(){
        return 'Iam singed up'
    }
    
    @Post('signin')
    signin(){
        return 'Iam sign in'
    }


}