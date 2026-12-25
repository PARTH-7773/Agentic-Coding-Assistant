import { ApiResponse } from "../interfaces/api-response.interface.js";


export function createApiResponese<T>(
    statusCode:number,message:string,data:T,
):ApiResponse<T> {
    return {
        success:true,
        message,
        statusCode,
        data,
        timestamp:new Date().toISOString()
    }
}