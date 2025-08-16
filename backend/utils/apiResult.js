function apiresult(status,result,message){
    return {status:status,message:message,result:result}
}
function apiError(message){
    return{status:"error",message:message}
}
function apiSuccess(result){
    return{status:"success",result:result}
}
module.exports={
    apiError,apiSuccess,apiresult
}