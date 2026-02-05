
/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
// import { ExternalFun } from "../External/ExternalFun";
// import { MyByteArray } from "../MyByteArray";
// 
// 
// //银行资料
// export class CMD_GP_UserInsureInfo
// {
//     //系统信息
//     public cbEnjoinInsure:number;							        //银行开关 1
//     public cbEnjoinTransfer:number;							        //转账开关 1
//     public cbBankEnable:number;							            //银行开馆 1 （0表示未开启,1表示已开启）
//     public wRevenueTake:number;							            //取款税收比例 2
//     public wRevenueTransfer:number;							        //转账税收比例 2
//     public wRevenueTransferMember:number;							//转账限制 2
//     public wServerID:number;							            //房间标识 2
//     public lUserScore:number;							            //用户游戏币 不可提现8
//     public lUserInsure:number;							            //银行游戏币 提现8
//     public lAllUserScore:number = 0;                                     //总的 8
//     public lTransferPrerequisite:number;							//转账条件 8
// 
//     public constructor() 
//     {
//     };
// 
//     public read(byte: MyByteArray): CMD_GP_UserInsureInfo 
//     {
//         var result: CMD_GP_UserInsureInfo = new CMD_GP_UserInsureInfo();
//         result.cbEnjoinInsure = byte.Pop_Byte();
//         result.cbEnjoinTransfer = byte.Pop_Byte();
//         result.cbBankEnable = byte.Pop_Byte();
//         result.wRevenueTake = byte.Pop_UInt16();
//         result.wRevenueTransfer = byte.Pop_UInt16();
//         result.wRevenueTransferMember = byte.Pop_UInt16();
//         result.wServerID = byte.Pop_UInt16();
//         result.lUserScore = byte.Pop_Score();
//         result.lUserInsure = byte.Pop_Score();
//         result.lAllUserScore = byte.Pop_Score();
//         result.lTransferPrerequisite = byte.Pop_Double();
//     
//         return result;
//     }
// }
// 
// 
// export class CMD_GP_UserEnableInsure
// {
//     public szInsurePass:string;  //用户密码   66
// 
// 
//     public lDataLenth = 66;                                //66
// 
// 
//     public constructor() {
//     };
// 
//     public toByteArray():MyByteArray
//     {
//         var result:MyByteArray = new MyByteArray();
//         result.createBuff(this.lDataLenth)
//         result.Append_UTF16le(this.szInsurePass,33);//string   //66
//         return result;
//     }
// }
// 
// // 存取金币
// export class CMD_GP_UserSaTScore
// {
//     public bSvaeOrTake:number;  //存取表示1  （0存1取）
//     public lOpScore:number;   //存取金币   8
//     public szPassword:string;   //密码   66
// 
//     public lDataLenth = 75;                                //1 + 8 + 66
// 
// 
//     public constructor() {
//     };
// 
//     public toByteArray():MyByteArray
//     {
//         var result:MyByteArray = new MyByteArray();
//         result.createBuff(this.lDataLenth);
//         result.Append_Byte(this.bSvaeOrTake);
//         result.Append_UInt64(this.lOpScore);
//         result.Append_UTF16le(this.szPassword,33);//string   //33
// 
//         return result;
//     }
// }
// 
// //游戏中存款
// export class CMD_GR_C_SaveScoreReqiest
// {
//     public lSaveScore:number;  //存取表示
// 
//     public lDataLenth = 8;
// 
// 
//     public constructor() {
//     };
// 
//     public toByteArray():MyByteArray
//     {
//         var result:MyByteArray = new MyByteArray();
//         result.createBuff(this.lDataLenth);
//         result.Append_Int64(this.lSaveScore);
// 
//         return result;
//     }
// }
// 
// //游戏中取款
// export class CMD_GR_C_TakeScoreReqiest
// {
//     public lSaveScore:number;  //存取表示
//     public szPassword:string;
// 
//     public lDataLenth = 74;
// 
// 
//     public constructor() {
//     };
// 
//     public toByteArray():MyByteArray
//     {
//         var result:MyByteArray = new MyByteArray();
//         result.createBuff(this.lDataLenth);
//         result.Append_Int64(this.lSaveScore);
//         result.Append_UTF16le(this.szPassword,33);//string   //33
// 
//         return result;
//     }
// }
// 
// //转账金币
// export class CMD_GP_UserTransferScore
// {
//     public lTransferScore:number;               //取出金币   8
//     public szPassword:string;                   //登录密码   66
//     public dwGameID:number;                     //目标用户   4
//     public szTransRemark:string;                 //备注   64
// 
//     public lDataLenth = 142;                                //8 + 66 +4 + 64
// 
// 
//     public constructor() {
//     };
// 
//     public toByteArray():MyByteArray
//     {
//         var result:MyByteArray = new MyByteArray();
//         result.createBuff(this.lDataLenth);
//         result.Append_UInt64(this.lTransferScore);
//         result.Append_UTF16le(this.szPassword,33);//string   //33
//         result.Append_Int32(this.dwGameID);
//         result.Append_UTF16le(this.szTransRemark,32);//string   //32
// 
//         return result;
//     }
// }
// 
// //银行成功
// export class CMD_GP_IndividuaResult
// {
//     public lUserScore:number;                  //身上金币 8
//     public lUserInsure:number;                 //银行金币   8
//     public szNotifyContent:string;              //提示内容   33
//    
//     public constructor() 
//     {
//     };
// 
//     public read(byte: MyByteArray): CMD_GP_IndividuaResult 
//     {
//         var result: CMD_GP_IndividuaResult = new CMD_GP_IndividuaResult();
//         result.lUserScore = byte.Pop_Score();
//         result.lUserInsure = byte.Pop_Double();
// 
//         var num:number = (byte.getLength() - 16)/2;
//         result.szNotifyContent = byte.Pop_String(num);
// 
//         return result;
//     }
// }
// 
// 
// //银行失败
// export class CMD_GP_UserInsureFailure
// {
//     public lResultCode:number;                      //错误代码   4
//     public szDescribeString:string;                 //描述消息   128
// 
//     public constructor() 
//     {
//     };
// 
//     public read(byte: MyByteArray): CMD_GP_UserInsureFailure 
//     {
//         var result: CMD_GP_UserInsureFailure = new CMD_GP_UserInsureFailure();
//         result.lResultCode = byte.Pop_UInt32();
//    
//         var num:number = (byte.getLength() - 4)/2;
//         result.szDescribeString = byte.Pop_String(num);
// 
//         return result;
//     }
// }
// 
// //游戏内银行成功
// export class CMD_GR_S_UserInsureSucces
// {
//     public lUserScore:number;                  //身上金币 8
//     public lUserInsure:number;                 //银行金币   8
//     public szNotifyContent:string;              //提示内容   128
//    
//     public constructor() 
//     {
//     };
// 
//     public read(byte: MyByteArray): CMD_GP_IndividuaResult 
//     {
//         var result: CMD_GP_IndividuaResult = new CMD_GP_IndividuaResult();
//         result.lUserScore = byte.Pop_Score();
//         result.lUserInsure = byte.Pop_Double();
// 
//         // var num:number = (byte.getLength() - 16)/2;
//         result.szNotifyContent = byte.Pop_String(128);
// 
//         return result;
//     }
// }
// 
// //开通结果
// export class CMD_GP_UserInsureEnableResult
// {
//     public cbInsureEnabled:number;                  //使能标识 I D (0开通)
//     public szDescribeString:string;                 //描述信息   128
// 
//     public constructor() {
// 
//     };
//     public read(byte: MyByteArray): CMD_GP_UserInsureEnableResult 
//     {
//         var result: CMD_GP_UserInsureEnableResult = new CMD_GP_UserInsureEnableResult();
// 
//         result.cbInsureEnabled = byte.Pop_Byte();
// 
//         var num:number = (byte.getLength() - 1)/2;
//         result.szDescribeString = byte.Pop_String(num);
// 
//         return result;
//     }
// }
// 
// //修改密码
// export class CMD_GP_ModifyInsurePass
// {
//     public szDesPassword:string;               //初始密码   66
//     public szScrPassword:string;               //修改密码   66
// 
//     public lDataLenth = 132;                                //66 + 66 
// 
// 
//     public constructor() {
//     };
// 
//     public toByteArray():MyByteArray
//     {
//         var result:MyByteArray = new MyByteArray();
//         result.createBuff(this.lDataLenth);
//         result.Append_UTF16le(this.szDesPassword, 33);//string   //32
//         result.Append_UTF16le(this.szScrPassword, 33);//string   //32
// 
//         return result;
//     }
// }
// 
// //操作结果
// export class CMD_GP_OperateResult
// {
//     public wSubCmdID:number;                      //消息码
//     public cbCode:number;                         //结果标识 I D (0成功)
//     public szDescribeString:string;               //描述信息   128
// 
//     public constructor() {
// 
//     };
//     public read(byte: MyByteArray): CMD_GP_OperateResult 
//     {
//         var result: CMD_GP_OperateResult = new CMD_GP_OperateResult();
//         byte.setOffset(8);
//         result.wSubCmdID = byte.Pop_UInt16();
//         result.cbCode = byte.Pop_Int32();
// 
//         var num:number = (byte.getLength() - 6)/2;
//         result.szDescribeString = byte.Pop_String(num);
// 
//         return result;
//     }
// }
// 
// 
// //验证密码
// export class CMD_GP_CheckInsurePass
// {
//     public szDesPassword:string;               //密码   66
// 
// 
//     public lDataLenth = 66;                                //66 
// 
// 
//     public constructor() {
//     };
// 
//     public toByteArray():MyByteArray
//     {
//         var result:MyByteArray = new MyByteArray();
//         result.createBuff(this.lDataLenth);
//         result.Append_UTF16le(this.szDesPassword, 33);//string   //32
//         return result;
//     }
// }
// 
// 
// export class CMD_FIRSTPAY_CS{
//     public dwUserID:number;
//     public szChannel:string;                                //渠道号
//     public szMachineID:string;   			                //机器标识 33
//     public lDataLenth = 66+66+4;                                  // 
//     // public lDataLenth = 4;  
//     public toByteArray():MyByteArray
//     {
//         var result:MyByteArray = new MyByteArray();
//         result.createBuff(this.lDataLenth);
//         result.Append_Int32(this.dwUserID);
//         result.Append_UTF16le(this.szChannel, 33);//string      //33
//         result.Append_UTF16le(this.szMachineID, 33);//string    //33
//         return result;
//     }
// 
// }
// 
// export class CMD_FIRSTPAY_SC{
//     public cbFirstPay:number;                                                //是否首冲
//     public cbBindMobile:number;                                              //是否已经bindmobile
//     public constructor() {
// 
//     };
//     public read(byte: MyByteArray): CMD_FIRSTPAY_SC 
//     {
//         var result: CMD_FIRSTPAY_SC = new CMD_FIRSTPAY_SC();
//         result.cbFirstPay = byte.Pop_Byte();
//         result.cbBindMobile = byte.Pop_Byte();
//         return result;
//     }
// }
