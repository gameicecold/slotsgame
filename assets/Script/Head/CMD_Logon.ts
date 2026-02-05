// ////////////////////////////////////////新的登录方式/////////////////////////////////////////
// ////////////////////////////////////////////////////////////////////////////////////////////
// //手机号码登录
// //token登录 
// //token登录新 渠道
// //账号登录 
// //游客登录
// //找回密码 
// //升级账号
// //升级账号
// //跟换机器 重新获取验证码登录，也是登录的命令
// //账号注册，注册完成会直接登录
// // 登陆失败
// //升级成功 
// // 升级失败
// //跟换机器 重新获取验证码登录，也是登录的命令
// //游戏列表信息
// //游戏等级配置（新版房间列表）
// //房间详情

import { _decorator, log, unt, unts, ss } from 'cc';
import { ExternalFun } from "../External/ExternalFun";
import { MyByteArray } from "../MyByteArray";

export class CMD_LogonOtherPlatform
{
//    //系统信息
    public wModuleID:number;							    //模块标识 2
	public dwPlazaVersion:number;							//广场版本 4
    public cbDeviceType:number;   			                //设备类型 1
    public cbClientType:number;   			                //登录类型（1 creator 2 小游戏）
    public cbClientAppID:number;                            //appid
    
//    //登录信息
    public cbGender:number;  			                    //用户性别 1
    public cbPlatformID:number;  		                    //平台编号 1
    public szUserUin:string;   			                    //用户Uin 33
    public szNickName:string;   			                //用户昵称 32
    public szCompellation:string;   			            //真实名字 16
//    //连接信息
    public szMachineID:string;   			                //机器标识 33
    public szMobilePhone:string;   			                //电话号码 16
    public szDeviceToken:string;   			                //绑定标志 65
    public strFaceUrl:string;   			                //头像链接 500
    public szChannel:string;                                //渠道号
    public lDataLenth = 1392+8+66+8;                                //1000 + 130 + 24 + 66 + 32 + 64 + 66 + 9
    public toByteArray():MyByteArray
    {
        var result:MyByteArray = new MyByteArray();
        result.createBuff(this.lDataLenth);
        result.Append_Int16(this.wModuleID);//word
//        //此处注意 因为我们设置版本肯定都是用 7,0,1 这种方式定义的加一个版本就是7,0,2
        result.Append_Int32(this.dwPlazaVersion);
        result.Append_Byte(this.cbDeviceType); //byte
        result.Append_Byte(this.cbClientType); //byte
        result.Append_Int32(this.cbClientAppID); //byte
        result.Append_Byte(this.cbGender); //byte
        result.Append_Byte(this.cbPlatformID); //byte 
        log("CMD_LogonOtherPlatform");
        log(this.szUserUin);
        result.Append_UTF16le(this.szUserUin, 33);//string  //33
        log("CMD_LogonOtherPlatform1");
        log(this.szNickName);
        result.Append_UTF16le(this.szNickName,32);//string  //32
        log("CMD_LogonOtherPlatform2");
        log(this.szCompellation);
        result.Append_UTF16le(this.szCompellation,16);//string    //16
        log("CMD_LogonOtherPlatform3");
        log(this.szMachineID);
        result.Append_UTF16le(this.szMachineID,33);//string   //33
        log("CMD_LogonOtherPlatform4");
        log(this.szMobilePhone);
        result.Append_UTF16le(this.szMobilePhone,16);//string  //16
        log("CMD_LogonOtherPlatform5");
        log("111111");
        result.Append_UTF16le("111111",65); //szDeviceToken[LEN_DEVICE_TOKEN];	//绑定设备标识
        log("CMD_LogonOtherPlatform6");
        log(this.strFaceUrl);
        result.Append_UTF16le(this.strFaceUrl, 500);
        log("CMD_LogonOtherPlatform7");
        result.Append_UTF16le(this.szChannel,33);
        return result;
    }
}

export class CMD_Logon_PHONE_NEW
{
    public cbDeviceType:number;   			                //设备类型 1
    public cbClientType:number;   			                //登录类型（1 creator 2 小游戏）
    public cbClientAppID:number;                            //appid
    public cbPlatformID:number;                             //
    public szUserUin:string;                                //33
    public szMachineID:string;   			                //机器标识 33
    public szMobilePhone:string;   			                //电话号码 16
    public szCode:string;                                   //验证码 12
    public szChannel:string;                                //渠道号 33
    public szAdID:string;
    public szIP:string;
    public szreserved1:string;
    public szreserved2:string;
    public szreserved3:string;
    public szreserved4:string;
    public szreserved5:string;
    
    public lDataLenth = 92+24+8+12+66+66+1+8  +256+32+66*5;                                //1 + 24 + 66 +24
//    //1+1+66+32+24
    public toByteArray():MyByteArray
    {
        var result:MyByteArray = new MyByteArray();
        result.createBuff(this.lDataLenth);
        result.Append_Byte(this.cbDeviceType); //byte
        result.Append_Byte(this.cbClientType); //byte
        result.Append_Int32(this.cbClientAppID);
        result.Append_Byte(this.cbPlatformID);
        result.Append_UTF16le(this.szUserUin,33);
        result.Append_UTF16le(this.szMachineID,33);//string   //33
        result.Append_UTF16le(this.szMobilePhone,16);//string  //12
        result.Append_UTF16le(this.szCode,12);//string  //12
        result.Append_UTF16le(this.szChannel,33);
        result.Append_UTF16le(this.szAdID,128);
        result.Append_UTF16le(this.szIP,16);
        result.Append_UTF16le(this.szreserved1,33);
        result.Append_UTF16le(this.szreserved2,33);
        result.Append_UTF16le(this.szreserved3,33);
        result.Append_UTF16le(this.szreserved4,33);
        result.Append_UTF16le(this.szreserved5,33);
        return result;
    }
}

export class CMD_Logon_AllOne{
    public cbPlatformID:number;                             //
    public dwAppID:number;
    public szMachineID:string;
    public szUserUin:string;
    public szVerCode:string;
    public szMobile:string;
    public szChannel:string;
    public szToken:string;
    public szClientIP:string;
    public szRefer:string;
    public szAaID:string;
    public szVersion:string;
    public szPackgeName:string;
    public szFromShareCode:string;
    public szGuiOrignal:string;
    public szGuiAppID:string;
    public szSidCode:string;
    public lDataLenth:number = 1+4+66+64+24+32+64+130+32+512*2 +128+32 +64+24 +64+64+128;
    public toByteArray():MyByteArray
    {
        var result:MyByteArray = new MyByteArray();
        result.createBuff(this.lDataLenth);
        result.Append_Byte(this.cbPlatformID);
        result.Append_UInt32(this.dwAppID); //byte
        result.Append_UTF16le(this.szMachineID,33);//string   //33
        result.Append_UTF16le(this.szUserUin,32);//string   //33
        result.Append_UTF16le(this.szVerCode,12);//string   //33
        result.Append_UTF16le(this.szMobile,16);//string   //33
        result.Append_UTF16le(this.szChannel,32);//string   //33
        result.Append_UTF16le(this.szToken,65);//string   //33
        result.Append_UTF16le(this.szClientIP,16);//string   //33
        result.Append_UTF16le(this.szRefer,512);//string   //33
        result.Append_UTF16le(this.szAaID,64);//string   //33
        result.Append_UTF16le(this.szVersion,16);//string   //33
        result.Append_UTF16le(this.szPackgeName,32);
        result.Append_UTF16le(this.szFromShareCode,12);
        result.Append_UTF16le(this.szGuiOrignal,32);
        result.Append_UTF16le(this.szGuiAppID,32);
        result.Append_UTF16le(this.szSidCode,64);
        return result;
    }
}

export class CMD_Logon_AllOneNew{
    public cbPlatformID:number;                             //
    public dwAppID:number;
    public szMachineID:string;
    public szUserUin:string;
    public szVerCode:string;
    public szMobile:string;
    public szChannel:string;
    public szToken:string;
    public szClientIP:string;
    public szRefer:string;
    public szAaID:string;
    public szVersion:string;
    public szPackgeName:string;
    public szFromShareCode:string;
    public szGuiOrignal:string;
    public szGuiAppID:string;
    public szSidCode:string;
    public szGAFid:string;
    public lDataLenth:number = 1+4+66+64+24+32+64+130+32+512*2 +128+32 +64+24 +64+64+128 +128;
    public toByteArray():MyByteArray
    {
        var result:MyByteArray = new MyByteArray();
        result.createBuff(this.lDataLenth);
        result.Append_Byte(this.cbPlatformID);
        result.Append_UInt32(this.dwAppID); //byte
        result.Append_UTF16le(this.szMachineID,33);//string   //33
        result.Append_UTF16le(this.szUserUin,32);//string   //33
        result.Append_UTF16le(this.szVerCode,12);//string   //33
        result.Append_UTF16le(this.szMobile,16);//string   //33
        result.Append_UTF16le(this.szChannel,32);//string   //33
        result.Append_UTF16le(this.szToken,65);//string   //33
        result.Append_UTF16le(this.szClientIP,16);//string   //33
        result.Append_UTF16le(this.szRefer,512);//string   //33
        result.Append_UTF16le(this.szAaID,64);//string   //33
        result.Append_UTF16le(this.szVersion,16);//string   //33
        result.Append_UTF16le(this.szPackgeName,32);
        result.Append_UTF16le(this.szFromShareCode,12);
        result.Append_UTF16le(this.szGuiOrignal,32);
        result.Append_UTF16le(this.szGuiAppID,32);
        result.Append_UTF16le(this.szSidCode,64);
        result.Append_UTF16le(this.szGAFid,64);
        return result;
    }
}

export class CMD_Logon_PHONE
{
    public cbDeviceType:number;   			                //设备类型 1
    public cbClientType:number;   			                //登录类型（1 creator 2 小游戏）
    public cbClientAppID:number;                            //appid
    public cbPlatformID:number;                             //
    public szUserUin:string;                                //33
    public szMachineID:string;   			                //机器标识 33
    public szMobilePhone:string;   			                //电话号码 16
    public szCode:string;                                   //验证码 12
    public szChannel:string;                                //渠道号 33
    
    public lDataLenth = 92+24+8+12+66+66+1+8;                                //1 + 24 + 66 +24
//    //1+1+66+32+24
    public toByteArray():MyByteArray
    {
        var result:MyByteArray = new MyByteArray();
        result.createBuff(this.lDataLenth);
        result.Append_Byte(this.cbDeviceType); //byte
        result.Append_Byte(this.cbClientType); //byte
        result.Append_Int32(this.cbClientAppID);
        result.Append_Byte(this.cbPlatformID);
        result.Append_UTF16le(this.szUserUin,33);
        result.Append_UTF16le(this.szMachineID,33);//string   //33
        result.Append_UTF16le(this.szMobilePhone,16);//string  //12
        result.Append_UTF16le(this.szCode,12);//string  //12
        result.Append_UTF16le(this.szChannel,33);
        return result;
    }
}

export class CMD_LogonToken
{
    public cbDeviceType:number;   			                //设备类型 1
    public cbClientType:number;   			                //登录类型（1 creator 2 小游戏 3token)
    public cbClientAppID:number;                            //appid
    public szDeviceToken:string;                            //token 65
    public szMachineID:string;   			                //机器标识 33
    
    public lDataLenth = 1+1+8+130+66;                                //2+66
    public toByteArray():MyByteArray
    {
        var result:MyByteArray = new MyByteArray();
        result.createBuff(this.lDataLenth);
        result.Append_Byte(this.cbDeviceType); //byte
        result.Append_Byte(this.cbClientType); //byte
        result.Append_Int32(this.cbClientAppID); //byte
        result.Append_UTF16le(this.szDeviceToken, 65);//string   //33
        result.Append_UTF16le(this.szMachineID, 33);//string   //33
        return result;
    }
}

export class CMD_LogonToken2
{
    public cbDeviceType:number;   			                //设备类型 1
    public cbClientType:number;   			                //登录类型（1 creator 2 小游戏 3token)
    public cbClientAppID:number;                            //appid
    public szDeviceToken:string;                            //token 65
    public szMachineID:string;   			                //机器标识 33
    public szChannel:string;
    
    public lDataLenth = 1+1+8+130+66 + 66;                                //2+66
    public toByteArray():MyByteArray
    {
        var result:MyByteArray = new MyByteArray();
        result.createBuff(this.lDataLenth);
        result.Append_Byte(this.cbDeviceType); //byte
        result.Append_Byte(this.cbClientType); //byte
        result.Append_Int32(this.cbClientAppID); //byte
        result.Append_UTF16le(this.szDeviceToken, 65);//string   //33
        result.Append_UTF16le(this.szMachineID, 33);//string   //33
        result.Append_UTF16le(this.szChannel,33);
        return result;
    }
}

export class CMD_LogonAccounts
{
    public cbDeviceType:number;   			                //设备类型 1
    public cbClientType:number;   			                //登录类型（1 creator 2 小游戏）
    public szLogonPass:string;   			                //登录密码 33
    public szAunt:string;   			                    //账号 32
    public szDeviceToken:string;                            //token 65
    public szMachineID:string;   			                //机器标识 33
//    //public szChannel:string;                                //渠道号
    
    public lDataLenth = 198+130;                                //1  + 66 +64 + 66
    public toByteArray():MyByteArray
    {
        var result:MyByteArray = new MyByteArray();
        result.createBuff(this.lDataLenth);
        result.Append_Byte(this.cbDeviceType); //byte
        result.Append_Byte(this.cbClientType); //byte
        result.Append_UTF16le(this.szLogonPass, 33);//string   //33
        result.Append_UTF16le(this.szAunt, 32);//string   //32
        result.Append_UTF16le(this.szDeviceToken, 65);//string   //33
        result.Append_UTF16le(this.szMachineID, 33);//string   //33
//        //result.Append_UTF16le(this.szChannel,33);
        return result;
    }
}

export class CMD_LogonVisitor
{
//    //系统信息
    public wModuleID:number;							    //模块标识 2
    public dwPlazaVersion:number;							//广场版本 4
    public cbDeviceType:number;   			                //设备类型 1
    public cbClientType:number;   			                //登录类型（1 creator 2 小游戏）
    public cbClientAppID:number;                            //appid
    public cbPlatformID:number;                             //平台编号
    public szUserUin:string;                                //33
    public szMachineID:string;   			                //机器标识 33
//    //public szMobilePhone:string;   			                //电话号码 12
    public szChannel:string;                                //渠道号
    
    public lDataLenth = 222-24+66 +66+1+8;                                //少了szMobilePhone字段，多了szChannel字段
    public toByteArray():MyByteArray
    {
        var result:MyByteArray = new MyByteArray();
        result.createBuff(this.lDataLenth);
        result.Append_Int16(this.wModuleID);//word
//        //此处注意 因为我们设置版本肯定都是用 7,0,1 这种方式定义的加一个版本就是7,0,2
        result.Append_Int32(this.dwPlazaVersion);
        result.Append_Byte(this.cbDeviceType); //byte
        result.Append_Byte(this.cbClientType); //byte
        result.Append_Int32(this.cbClientAppID); //byte
        result.Append_Byte(this.cbPlatformID); //byte
        result.Append_UTF16le(this.szUserUin,33);
        result.Append_UTF16le(this.szMachineID, 33);//string   //33
//        //result.Append_UTF16le(this.szMobilePhone, 12);//string  //12
        result.Append_UTF16le(this.szChannel,33);
        return result;
    }
}

export class CMD_ModifyPassword
{
    public szPassWord:string;   			                //密码 33
    public cbClientType:number;   			                //登录类型（1 creator 2 小游戏）
    public szMachineID:string;   			                //机器标识 33
    public szMobilePhone:string;   			                //电话号码 12
    public szCheckCode:string;   			                //验证码 7
    
    public lDataLenth = 171;                                //66+ 66 + 24 + 14
    public toByteArray():MyByteArray
    {
        var result:MyByteArray = new MyByteArray();
        result.createBuff(this.lDataLenth);
        result.Append_UTF16le(this.szPassWord, 33);//string   //33
        result.Append_Byte(this.cbClientType); //byte
        result.Append_UTF16le(this.szMachineID, 33);//string   //33
        result.Append_UTF16le(this.szMobilePhone, 12);//string   //33
        result.Append_UTF16le(this.szCheckCode, 7);//string  //12
        return result;
    }
}

export class CMD_UpdateAccountWX
{
    public cbPlatformID:number;  		                    //平台编号 1
    public szUserUin:string;   			                    //用户Uin 33
    public szNickName:string;   			                //用户昵称 32
    public strFaceUrl:string;   			                //头像链接 500
    public szMachineID:string;   			                //机器标识 33
    public szMobilePhone:string;   			                //电话号码 12
   
    public lDataLenth = 1221;                                //1 + 66 + 64 + 1000 + 66 + 24
    public toByteArray():MyByteArray
    {
        var result:MyByteArray = new MyByteArray();
        result.createBuff(this.lDataLenth);
        result.Append_Byte(this.cbPlatformID); //byte 
        result.Append_UTF16le(this.szUserUin, 33);//string  //33
        result.Append_UTF16le(this.szNickName,32);//string  //32
        result.Append_UTF16le(this.strFaceUrl, 500);
        result.Append_UTF16le(this.szMachineID, 33);//string   //33
        result.Append_UTF16le(this.szMobilePhone, 12);//string   //33
        return result;
    }
}

export class CMD_UpdateAccountPH
{
    public szPassWord:string;   			                //密码 33
    public szMachineID:string;   			                //机器标识 33
    public szMobilePhone:string;   			                //电话号码 12
    public szCheckCode:string;   			                //验证码 7
    public dwSpreaderGameID:number;   			            //推荐标识 4
    public lDataLenth = 174;                                //66+ 66 + 24 + 14 + 4
    public toByteArray():MyByteArray
    {
        var result:MyByteArray = new MyByteArray();
        result.createBuff(this.lDataLenth);
        result.Append_UTF16le(this.szPassWord, 33);//string   //33
        result.Append_UTF16le(this.szMachineID, 33);//string   //33
        result.Append_UTF16le(this.szMobilePhone, 12);//string   //33
        result.Append_UTF16le(this.szCheckCode, 7);//string   //33
        result.Append_UInt32(this.dwSpreaderGameID);
        return result;
    }
}

export class CMD_Change_Machine
{
    public cbDeviceType:number;   			                //设备类型 1
    public cbClientType:number;   			                //登录类型（1 creator 2 小游戏）
    public szMachineID:string;   			                //机器标识 33
    public szMobilePhone:string;   			                //电话号码 12
    public szCheckCode:string;   			                //验证码 7
    
    public lDataLenth = 106;                                //1 + 24 + 66 +14
    public toByteArray():MyByteArray
    {
        var result:MyByteArray = new MyByteArray();
        result.createBuff(this.lDataLenth);
        result.Append_Byte(this.cbDeviceType); //byte
        result.Append_Byte(this.cbClientType); //byte
        result.Append_UTF16le(this.szMachineID,33);//string   //33
        result.Append_UTF16le(this.szMobilePhone,12);//string  //12
        result.Append_UTF16le(this.szCheckCode,7);//string  //7
        return result;
    }
}

export class CMD_RegisterAccount
{
    public cbDeviceType:number;   			                //设备类型 1
    public cbClientType:number;   			                //登录类型（1 creator 2 小游戏）
    public szLogonPass:string;   			                //登录密码 33
//    //登录信息
    public dwSpreaderGameID:number;   			            //推荐标识 4
    public szMachineID:string;   			                //机器标识 33
    public szMobilePhone:string;   			                //电话号码 12
    public szCheckCode:string;   			                //验证码 7
    
    public lDataLenth = 176;                                //1 + 66 +4 + 66 + 24 + 14
    public toByteArray():MyByteArray
    {
        var result:MyByteArray = new MyByteArray();
        result.createBuff(this.lDataLenth);
        result.Append_Byte(this.cbDeviceType); //byte
        result.Append_Byte(this.cbClientType); //byte
        result.Append_UTF16le(this.szLogonPass,33);//string   //33
        
        result.Append_Int32(this.dwSpreaderGameID);//dword   //4
        result.Append_UTF16le(this.szMachineID,33);//string   //33
        result.Append_UTF16le(this.szMobilePhone,12);//string  //12
        result.Append_UTF16le(this.szCheckCode,7);//string  //7
        return result;
    }
}

export class CMD_LogonSucess
{
    public wFaceID:number;                                          //头像标识
    public cbGender:number;                                         //用户性别
    public dwUserID:number;                                         //用户 I D
    public dwGameID:number;                                         //游戏 I D
    public cbPlatformType:number;                                   //type
//    //财富信息
//    // public lUserScore:number;                                       //用户金币
//    // public lUserInsure:number;                                      //用户银行
//    //约战房相关卡
    public dwLockServerID:number;                                   //锁定房间
    public dwKindID:number;                                         //游戏类型
    public cbNewAunt:number;
    public szNickName:string;                                       //用户昵称
    public szDeviceToken:string;                                    //token
//    // public szFaceUrl:string                                        //头像地址
    public szJsonConfig:string;
    public szUserDataJson:string;
//    // public dwCustomID:number;                                       //自定头像
//    // public szAccounts:string;                                       //用户帐号
//    // public szSign:string                                            //个性签名
//    // public lDiamond:number;                                         //钻石
//    //扩展信息
//    // public cbInsureEnabled:number;                                  //银行使能标识
//    // public cbIsAgent:number;                                        //代理标识
//    // // public cbMoorMachine:number;                                    //锁定机器
//    // public dwSpreaderID:number;                                     //代理ID
//    // public nAwardsTickets:number;
//    // public nFaceUrlLen:number;                                      //头像地址长度
//    // public szIpAdress:string                                        //ip
    public constructor() {
        // };

        // public read(byte: MyByteArray): CMD_LogonSucess {
        // var result: CMD_LogonSucess = new CMD_LogonSucess();
        // try{
        // result.wFaceID = byte.Pop_Int16();
        // result.cbGender = byte.Pop_Byte();
        // result.dwUserID = byte.Pop_Int32();
        // result.dwGameID = byte.Pop_Int32();
        // result.cbPlatformType = byte.Pop_Byte();
//            // result.lUserScore = byte.Pop_Double();
//            // result.lUserInsure = byte.Pop_Double();
        // result.dwLockServerID = byte.Pop_Int32();
        // result.dwKindID = byte.Pop_Int32();
        // result.cbNewAccount = byte.Pop_Byte();
        // result.szNickName = byte.Pop_String(32);
        // result.szDeviceToken = byte.Pop_String(65);
//            // result.szFaceUrl = byte.Pop_String(512);
        // result.szJsonConfig = byte.Pop_String(512);
        // result.szUserDataJson = byte.Pop_String(512);
        // }catch(e){

        // }

        // return result;
    }
}

export class CMD_QueryShowConfig
{
    public szUserID:number;  //自己的id   4
    public szChannel:string;  //分享者的码   16
    public lDataLenth = 70;                                //66
    public constructor() {
        // };

        // public toByteArray():MyByteArray
        // {
        // var result:MyByteArray = new MyByteArray();
        // result.createBuff(this.lDataLenth)
        // result.Append_Int32(this.szUserID);
        // result.Append_UTF16le(this.szChannel,33);//string   //66

        // return result;
    }
}

export class CMD_PlazaShowConfig
{
    public szShowConfig:string;
    public constructor() {
        // };

        // public read(byte: MyByteArray): CMD_PlazaShowConfig
        // {
        // var result: CMD_PlazaShowConfig = new CMD_PlazaShowConfig();

        // result.szShowConfig = byte.Pop_String(1024)

        // return result;
    }
}

export class CMD_LogonFailure
{
    public lResultCode:number;              //错误代码
    public szDescribeString:string;         //描述信息
    public constructor()
    {
    };
     public read(byte: MyByteArray): CMD_LogonFailure 
     {
        var result:CMD_LogonFailure = new CMD_LogonFailure();
        result.lResultCode = byte.Pop_Int32();
        var num:number = (byte.getLength() - 4)/2;
        result.szDescribeString = byte.Pop_String(num);
        
        return result;
    }
}

export class CMD_UpdateSuccess
{
    public szAunts:string;                                       //用户帐号
    public szNickName:string;                                       //用户昵称
//    //财富信息
    public lUserScore:number;                                       //用户金币
    public lUserInsure:number;                                      //用户银行
    public lDiamond:number;                                         //钻石
    public nAwardsTickets:number;                                   //奖券
    public constructor()
    {
    };
     public read(byte: MyByteArray): CMD_UpdateSuss 
     {
        var result:CMD_UpdateSuss = new CMD_UpdateSuss();
        result.szAunts = byte.Pop_String(32);
        result.szNickName = byte.Pop_String(32);
        result.lUserScore = byte.Pop_Score();
        result.lUserInsure = byte.Pop_Double();
        result.lDiamond = byte.Pop_Int64();
        result.nAwardsTickets = byte.Pop_Int32();
        
        return result;
    }
}

export class CMD_UpdateFailure
{
    public lResultCode:number;              //错误代码
    public szDescribeString:string;         //描述信息
    public constructor()
    {
    };
     public read(byte: MyByteArray): CMD_UpdateFailure 
     {
        var result:CMD_UpdateFailure = new CMD_UpdateFailure();
        result.lResultCode = byte.Pop_Int32();
        var num:number = (byte.getLength() - 2)/2;
        result.szDescribeString = byte.Pop_String(num);
        
        return result;
    }
}

export class msgHead
{
    public bIsFinish:boolean;   			                //是否结束 
    public wItemCount:number;   			                //列表数目 2
    public constructor()
    {
    };
    public read(byte: MyByteArray): msgHead 
    {
        var result:msgHead = new msgHead();
        result.bIsFinish = byte.Pop_Boolean();
        result.wItemCount = byte.Pop_Int16();
        return result;
    }
}

export class tagGameKindItem
{
    public dwKindID:number;   			                    //游戏索引 4
    public wTypeID:number;   			                    //类型索引 2
    public nClientVersion:number;   			            //游戏版本 4
    public nResVersion:number;   			                //资源版本 4
    public wKindMask:number;   			                    //类型掩码 2
    public wSortID:number;   			                    //排序索引 2
    public szKindName:string;   			                //游戏名称 32
    public szModuleName:string;   			                //模块名称 32
    
    public constructor()
    {
    };
     public read(byte: MyByteArray): tagGameKindItem 
     {
        var result:tagGameKindItem = new tagGameKindItem();
        result.dwKindID = byte.Pop_UInt32();
        result.wTypeID = byte.Pop_Int16();
        result.nClientVersion = byte.Pop_Int32();
        result.nResVersion = byte.Pop_Int32();
        result.wKindMask = byte.Pop_Int16();
        result.wSortID = byte.Pop_Int16();
        result.szKindName = byte.Pop_String(32);
        result.szModuleName = byte.Pop_String(32);
        
        return result;
    }
}

export class tagGamelevelOption
{
    public wServerID:number;   			                    //serverid 2
    public dwKindID:number;   			                    //游戏索引 4
    public dwNodeID:number;
    public wServerType:number;   			                //房间类型 2
    public wServerLevel:number;   			                //房间等级 2
    public lCellScore:number;   			                //单元积分 8
    public cbEnterMember:number;   			                //进入会员 1
    public lEnterScore:number;   			                //进入积分 8
    public dwServerRule:number;   			                //房间规则 4
    public dwMatchCount:number;
    public szGameInfomation:string;   			             //桌子数目 32
    
    public constructor()
    {
    };
     public read(byte: MyByteArray): tagGamelevelOption 
     {
        var result:tagGamelevelOption = new tagGamelevelOption();
        result.wServerID = byte.Pop_Int16();
        result.dwKindID = byte.Pop_UInt32();
        result.dwNodeID = byte.Pop_UInt32();
        result.wServerType = byte.Pop_Int16();
        result.wServerLevel = byte.Pop_Int16();
        result.lCellScore = byte.Pop_Score();
        result.cbEnterMember = byte.Pop_Byte();
        result.lEnterScore = byte.Pop_Score();
        result.dwServerRule = byte.Pop_Int32();
        result.dwMatchCount = byte.Pop_Byte();
        result.szGameInfomation = byte.Pop_String(32);
        return result;
    }
}

export class tagGameServer
{
    public dwKindID:number;   			                    //游戏索引 5
    public wNodeID:number;   			                    //节点索引 2
    public wSortID:number;   			                    //排序索引 2
    public wServerID:number;   			                    //房间索引 2
    public wServerKind:number;   			                //房间类型 2
    public wServerType:number;   			                //房间类型 2
    public wServerLevel:number;   			                //房间等级 2
    public wServerPort:number;   			                //房间端口 2
    public lCellScore:number;   			                //单元积分 8
    public cbEnterMember:number;   			                //进入会员 1
    public lEnterScore:number;   			                //进入积分 8
    public dwServerRule:number;   			                //房间规则 4
    public dwOnLineCount:number;   			                //在线人数 4
    public dwAndroidCount:number;   			            //机器人数 4
    public dwFullCount:number;   			                //满员人数 4
    public szServerAddr:string;   			                //房间名称 32
    public szServerName:string;   			                //房间名称 32
    public dwSurportType:number;   			                //支持类型 4
    public wTableCount:number;   			                //桌子数目 2
//    //配置属性
    public dwSetPlayerCount:number;   			             //支持类型 4
    public szGameInfomation:string;   			             //桌子数目 32
    
    public constructor()
    {
    };
     public read(byte: MyByteArray): tagGameServer 
     {
        var result:tagGameServer = new tagGameServer();
        result.dwKindID = byte.Pop_UInt32();
        result.wNodeID = byte.Pop_Int16();
        result.wSortID = byte.Pop_Int16();
        result.wServerID = byte.Pop_Int16();
        result.wServerKind = byte.Pop_Int16();
        result.wServerType = byte.Pop_Int16();
        result.wServerLevel = byte.Pop_Int16();
        result.wServerPort = byte.Pop_Int16();
        result.lCellScore = byte.Pop_Score();
        result.cbEnterMember = byte.Pop_Byte();
        result.lEnterScore = byte.Pop_Score();
        result.dwServerRule = byte.Pop_Int32();
        result.dwOnLineCount = byte.Pop_Int32();
        result.dwAndroidCount = byte.Pop_Int32();
        result.dwFullCount = byte.Pop_Int32();
        result.szServerAddr = byte.Pop_String(32);
        result.szServerName = byte.Pop_String(32);
        result.dwSurportType = byte.Pop_Int32();
        result.wTableCount = byte.Pop_Int16();
        result.dwSetPlayerCount = byte.Pop_Int32();
        result.szGameInfomation = byte.Pop_String(32);
        
        return result;
    }
}


/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
// import { ExternalFun } from "../External/ExternalFun";
// import { MyByteArray } from "../MyByteArray";
// 
// 
// export class CMD_LogonOtherPlatform
// {
//     //系统信息
//     public wModuleID:number;							    //模块标识 2
// 	public dwPlazaVersion:number;							//广场版本 4
//     public cbDeviceType:number;   			                //设备类型 1
//     public cbClientType:number;   			                //登录类型（1 creator 2 小游戏）
//     public cbClientAppID:number;                            //appid
// 
//     
//     //登录信息
//     public cbGender:number;  			                    //用户性别 1
//     public cbPlatformID:number;  		                    //平台编号 1
//     public szUserUin:string;   			                    //用户Uin 33
//     public szNickName:string;   			                //用户昵称 32
//     public szCompellation:string;   			            //真实名字 16
// 
//     //连接信息
//     public szMachineID:string;   			                //机器标识 33
//     public szMobilePhone:string;   			                //电话号码 16
//     public szDeviceToken:string;   			                //绑定标志 65
//     public strFaceUrl:string;   			                //头像链接 500
//     public szChannel:string;                                //渠道号
// 
// 
//     public lDataLenth = 1392+8+66+8;                                //1000 + 130 + 24 + 66 + 32 + 64 + 66 + 9
// 
//     public toByteArray():MyByteArray
//     {
//         var result:MyByteArray = new MyByteArray();
//         result.createBuff(this.lDataLenth);
// 
//         result.Append_Int16(this.wModuleID);//word
//         //此处注意 因为我们设置版本肯定都是用 7,0,1 这种方式定义的加一个版本就是7,0,2
//         result.Append_Int32(this.dwPlazaVersion);
//         result.Append_Byte(this.cbDeviceType); //byte
// 
//         result.Append_Byte(this.cbClientType); //byte
//         result.Append_Int32(this.cbClientAppID); //byte
// 
//         result.Append_Byte(this.cbGender); //byte
//         result.Append_Byte(this.cbPlatformID); //byte 
// 
//         cc.log("CMD_LogonOtherPlatform");
//         cc.log(this.szUserUin);
//         result.Append_UTF16le(this.szUserUin, 33);//string  //33
//         cc.log("CMD_LogonOtherPlatform1");
//         cc.log(this.szNickName);
//         result.Append_UTF16le(this.szNickName,32);//string  //32
//         cc.log("CMD_LogonOtherPlatform2");
//         cc.log(this.szCompellation);
//         result.Append_UTF16le(this.szCompellation,16);//string    //16
//         cc.log("CMD_LogonOtherPlatform3");
//         cc.log(this.szMachineID);
//         result.Append_UTF16le(this.szMachineID,33);//string   //33
//         cc.log("CMD_LogonOtherPlatform4");
//         cc.log(this.szMobilePhone);
//         result.Append_UTF16le(this.szMobilePhone,16);//string  //16
//         cc.log("CMD_LogonOtherPlatform5");
//         cc.log("111111");
//         result.Append_UTF16le("111111",65); //szDeviceToken[LEN_DEVICE_TOKEN];	//绑定设备标识
//         cc.log("CMD_LogonOtherPlatform6");
//         cc.log(this.strFaceUrl);
//         result.Append_UTF16le(this.strFaceUrl, 500);
//         cc.log("CMD_LogonOtherPlatform7");
//         result.Append_UTF16le(this.szChannel,33);
// 
//         return result;
//     }
// }
// 
// ////////////////////////////////////////新的登录方式/////////////////////////////////////////
// export class CMD_Logon_PHONE_NEW
// {
//     public cbDeviceType:number;   			                //设备类型 1
//     public cbClientType:number;   			                //登录类型（1 creator 2 小游戏）
//     public cbClientAppID:number;                            //appid
//     public cbPlatformID:number;                             //
//     public szUserUin:string;                                //33
//     public szMachineID:string;   			                //机器标识 33
//     public szMobilePhone:string;   			                //电话号码 16
// 
//     public szCode:string;                                   //验证码 12
//     public szChannel:string;                                //渠道号 33
// 
//     public szAdID:string;
//     public szIP:string;
//     public szreserved1:string;
//     public szreserved2:string;
//     public szreserved3:string;
//     public szreserved4:string;
//     public szreserved5:string;
// 
//     
//     public lDataLenth = 92+24+8+12+66+66+1+8  +256+32+66*5;                                //1 + 24 + 66 +24
//     //1+1+66+32+24
// 
//     public toByteArray():MyByteArray
//     {
//         var result:MyByteArray = new MyByteArray();
//         result.createBuff(this.lDataLenth);
// 
//         result.Append_Byte(this.cbDeviceType); //byte
// 
//         result.Append_Byte(this.cbClientType); //byte
//         result.Append_Int32(this.cbClientAppID);
//         result.Append_Byte(this.cbPlatformID);
//         result.Append_UTF16le(this.szUserUin,33);
// 
//         result.Append_UTF16le(this.szMachineID,33);//string   //33
//         result.Append_UTF16le(this.szMobilePhone,16);//string  //12
//         result.Append_UTF16le(this.szCode,12);//string  //12
//         result.Append_UTF16le(this.szChannel,33);
// 
//         result.Append_UTF16le(this.szAdID,128);
//         result.Append_UTF16le(this.szIP,16);
//         result.Append_UTF16le(this.szreserved1,33);
//         result.Append_UTF16le(this.szreserved2,33);
//         result.Append_UTF16le(this.szreserved3,33);
//         result.Append_UTF16le(this.szreserved4,33);
//         result.Append_UTF16le(this.szreserved5,33);
//         return result;
//     }
// }
// 
// export class CMD_Logon_AllOne{
//     public cbPlatformID:number;                             //
//     public dwAppID:number;
//     public szMachineID:string;
//     public szUserUin:string;
//     public szVerCode:string;
//     public szMobile:string;
//     public szChannel:string;
//     public szToken:string;
//     public szClientIP:string;
//     public szRefer:string;
//     public szAaID:string;
//     public szVersion:string;
//     public szPackgeName:string;
//     public szFromShareCode:string;
//     public szGuiOrignal:string;
//     public szGuiAppID:string;
//     public szSidCode:string;
// 
//     public lDataLenth:number = 1+4+66+64+24+32+64+130+32+512*2 +128+32 +64+24 +64+64+128;
// 
//     public toByteArray():MyByteArray
//     {
//         var result:MyByteArray = new MyByteArray();
//         result.createBuff(this.lDataLenth);
//         result.Append_Byte(this.cbPlatformID);
//         result.Append_UInt32(this.dwAppID); //byte
//         result.Append_UTF16le(this.szMachineID,33);//string   //33
//         result.Append_UTF16le(this.szUserUin,32);//string   //33
//         result.Append_UTF16le(this.szVerCode,12);//string   //33
//         result.Append_UTF16le(this.szMobile,16);//string   //33
//         result.Append_UTF16le(this.szChannel,32);//string   //33
//         result.Append_UTF16le(this.szToken,65);//string   //33
//         result.Append_UTF16le(this.szClientIP,16);//string   //33
//         result.Append_UTF16le(this.szRefer,512);//string   //33
//         result.Append_UTF16le(this.szAaID,64);//string   //33
//         result.Append_UTF16le(this.szVersion,16);//string   //33
// 
//         result.Append_UTF16le(this.szPackgeName,32);
//         result.Append_UTF16le(this.szFromShareCode,12);
// 
//         result.Append_UTF16le(this.szGuiOrignal,32);
//         result.Append_UTF16le(this.szGuiAppID,32);
//         result.Append_UTF16le(this.szSidCode,64);
//         return result;
//     }
// }
// ////////////////////////////////////////////////////////////////////////////////////////////
// 
// export class CMD_Logon_AllOneNew{
//     public cbPlatformID:number;                             //
//     public dwAppID:number;
//     public szMachineID:string;
//     public szUserUin:string;
//     public szVerCode:string;
//     public szMobile:string;
//     public szChannel:string;
//     public szToken:string;
//     public szClientIP:string;
//     public szRefer:string;
//     public szAaID:string;
//     public szVersion:string;
//     public szPackgeName:string;
//     public szFromShareCode:string;
//     public szGuiOrignal:string;
//     public szGuiAppID:string;
//     public szSidCode:string;
//     public szGAFid:string;
// 
//     public lDataLenth:number = 1+4+66+64+24+32+64+130+32+512*2 +128+32 +64+24 +64+64+128 +128;
// 
//     public toByteArray():MyByteArray
//     {
//         var result:MyByteArray = new MyByteArray();
//         result.createBuff(this.lDataLenth);
//         result.Append_Byte(this.cbPlatformID);
//         result.Append_UInt32(this.dwAppID); //byte
//         result.Append_UTF16le(this.szMachineID,33);//string   //33
//         result.Append_UTF16le(this.szUserUin,32);//string   //33
//         result.Append_UTF16le(this.szVerCode,12);//string   //33
//         result.Append_UTF16le(this.szMobile,16);//string   //33
//         result.Append_UTF16le(this.szChannel,32);//string   //33
//         result.Append_UTF16le(this.szToken,65);//string   //33
//         result.Append_UTF16le(this.szClientIP,16);//string   //33
//         result.Append_UTF16le(this.szRefer,512);//string   //33
//         result.Append_UTF16le(this.szAaID,64);//string   //33
//         result.Append_UTF16le(this.szVersion,16);//string   //33
// 
//         result.Append_UTF16le(this.szPackgeName,32);
//         result.Append_UTF16le(this.szFromShareCode,12);
// 
//         result.Append_UTF16le(this.szGuiOrignal,32);
//         result.Append_UTF16le(this.szGuiAppID,32);
//         result.Append_UTF16le(this.szSidCode,64);
// 
//         result.Append_UTF16le(this.szGAFid,64);
//         return result;
//     }
// }
// 
// //手机号码登录
// export class CMD_Logon_PHONE
// {
//     public cbDeviceType:number;   			                //设备类型 1
//     public cbClientType:number;   			                //登录类型（1 creator 2 小游戏）
//     public cbClientAppID:number;                            //appid
//     public cbPlatformID:number;                             //
//     public szUserUin:string;                                //33
//     public szMachineID:string;   			                //机器标识 33
//     public szMobilePhone:string;   			                //电话号码 16
// 
//     public szCode:string;                                   //验证码 12
//     public szChannel:string;                                //渠道号 33
// 
//     
//     public lDataLenth = 92+24+8+12+66+66+1+8;                                //1 + 24 + 66 +24
//     //1+1+66+32+24
// 
//     public toByteArray():MyByteArray
//     {
//         var result:MyByteArray = new MyByteArray();
//         result.createBuff(this.lDataLenth);
// 
//         result.Append_Byte(this.cbDeviceType); //byte
// 
//         result.Append_Byte(this.cbClientType); //byte
//         result.Append_Int32(this.cbClientAppID);
//         result.Append_Byte(this.cbPlatformID);
//         result.Append_UTF16le(this.szUserUin,33);
// 
//         result.Append_UTF16le(this.szMachineID,33);//string   //33
//         result.Append_UTF16le(this.szMobilePhone,16);//string  //12
//         result.Append_UTF16le(this.szCode,12);//string  //12
//         result.Append_UTF16le(this.szChannel,33);
//         return result;
//     }
// }
// 
// //token登录 
// export class CMD_LogonToken
// {
//     public cbDeviceType:number;   			                //设备类型 1
//     public cbClientType:number;   			                //登录类型（1 creator 2 小游戏 3token)
//     public cbClientAppID:number;                            //appid
//     public szDeviceToken:string;                            //token 65
//     public szMachineID:string;   			                //机器标识 33
//     
//     public lDataLenth = 1+1+8+130+66;                                //2+66
// 
//     public toByteArray():MyByteArray
//     {
//         var result:MyByteArray = new MyByteArray();
//         result.createBuff(this.lDataLenth);
// 
//         result.Append_Byte(this.cbDeviceType); //byte
//         result.Append_Byte(this.cbClientType); //byte
//         result.Append_Int32(this.cbClientAppID); //byte
// 
//         result.Append_UTF16le(this.szDeviceToken, 65);//string   //33
//         result.Append_UTF16le(this.szMachineID, 33);//string   //33
//         return result;
//     }
// }
// 
// //token登录新 渠道
// export class CMD_LogonToken2
// {
//     public cbDeviceType:number;   			                //设备类型 1
//     public cbClientType:number;   			                //登录类型（1 creator 2 小游戏 3token)
//     public cbClientAppID:number;                            //appid
//     public szDeviceToken:string;                            //token 65
//     public szMachineID:string;   			                //机器标识 33
//     public szChannel:string;
//     
//     public lDataLenth = 1+1+8+130+66 + 66;                                //2+66
// 
//     public toByteArray():MyByteArray
//     {
//         var result:MyByteArray = new MyByteArray();
//         result.createBuff(this.lDataLenth);
// 
//         result.Append_Byte(this.cbDeviceType); //byte
//         result.Append_Byte(this.cbClientType); //byte
//         result.Append_Int32(this.cbClientAppID); //byte
// 
//         result.Append_UTF16le(this.szDeviceToken, 65);//string   //33
//         result.Append_UTF16le(this.szMachineID, 33);//string   //33
//         result.Append_UTF16le(this.szChannel,33);
//         return result;
//     }
// }
// 
// //账号登录 
// export class CMD_LogonAccounts
// {
//     public cbDeviceType:number;   			                //设备类型 1
//     public cbClientType:number;   			                //登录类型（1 creator 2 小游戏）
// 
//     public szLogonPass:string;   			                //登录密码 33
//     public szAccount:string;   			                    //账号 32
//     public szDeviceToken:string;                            //token 65
// 
//     public szMachineID:string;   			                //机器标识 33
//     //public szChannel:string;                                //渠道号
// 
//     
//     public lDataLenth = 198+130;                                //1  + 66 +64 + 66
// 
//     public toByteArray():MyByteArray
//     {
//         var result:MyByteArray = new MyByteArray();
//         result.createBuff(this.lDataLenth);
// 
//         result.Append_Byte(this.cbDeviceType); //byte
//         result.Append_Byte(this.cbClientType); //byte
// 
//         result.Append_UTF16le(this.szLogonPass, 33);//string   //33
//         result.Append_UTF16le(this.szAccount, 32);//string   //32
//         result.Append_UTF16le(this.szDeviceToken, 65);//string   //33
//         result.Append_UTF16le(this.szMachineID, 33);//string   //33
//         //result.Append_UTF16le(this.szChannel,33);
//         return result;
//     }
// }
// 
// //游客登录
// export class CMD_LogonVisitor
// {
//     //系统信息
// 
//     public wModuleID:number;							    //模块标识 2
//     public dwPlazaVersion:number;							//广场版本 4
//     public cbDeviceType:number;   			                //设备类型 1
//     public cbClientType:number;   			                //登录类型（1 creator 2 小游戏）
//     public cbClientAppID:number;                            //appid
//     public cbPlatformID:number;                             //平台编号
//     public szUserUin:string;                                //33
//     public szMachineID:string;   			                //机器标识 33
//     //public szMobilePhone:string;   			                //电话号码 12
//     public szChannel:string;                                //渠道号
// 
//     
//     public lDataLenth = 222-24+66 +66+1+8;                                //少了szMobilePhone字段，多了szChannel字段
// 
//     public toByteArray():MyByteArray
//     {
//         var result:MyByteArray = new MyByteArray();
//         result.createBuff(this.lDataLenth);
// 
//         result.Append_Int16(this.wModuleID);//word
//         //此处注意 因为我们设置版本肯定都是用 7,0,1 这种方式定义的加一个版本就是7,0,2
//         result.Append_Int32(this.dwPlazaVersion);
//         result.Append_Byte(this.cbDeviceType); //byte
// 
//         result.Append_Byte(this.cbClientType); //byte
//         result.Append_Int32(this.cbClientAppID); //byte
//         result.Append_Byte(this.cbPlatformID); //byte
//         result.Append_UTF16le(this.szUserUin,33);
//         result.Append_UTF16le(this.szMachineID, 33);//string   //33
//         //result.Append_UTF16le(this.szMobilePhone, 12);//string  //12
//         result.Append_UTF16le(this.szChannel,33);
//         return result;
//     }
// }
// 
// //找回密码 
// export class CMD_ModifyPassword
// {
//     public szPassWord:string;   			                //密码 33
//     public cbClientType:number;   			                //登录类型（1 creator 2 小游戏）
// 
//     public szMachineID:string;   			                //机器标识 33
//     public szMobilePhone:string;   			                //电话号码 12
//     public szCheckCode:string;   			                //验证码 7
// 
//     
//     public lDataLenth = 171;                                //66+ 66 + 24 + 14
// 
//     public toByteArray():MyByteArray
//     {
//         var result:MyByteArray = new MyByteArray();
//         result.createBuff(this.lDataLenth);
// 
//         result.Append_UTF16le(this.szPassWord, 33);//string   //33
// 
//         result.Append_Byte(this.cbClientType); //byte
// 
//         result.Append_UTF16le(this.szMachineID, 33);//string   //33
//         result.Append_UTF16le(this.szMobilePhone, 12);//string   //33
//         result.Append_UTF16le(this.szCheckCode, 7);//string  //12
//         return result;
//     }
// }
// 
// //升级账号
// export class CMD_UpdateAccountWX
// {
//     public cbPlatformID:number;  		                    //平台编号 1
//     public szUserUin:string;   			                    //用户Uin 33
//     public szNickName:string;   			                //用户昵称 32
//     public strFaceUrl:string;   			                //头像链接 500
//     public szMachineID:string;   			                //机器标识 33
//     public szMobilePhone:string;   			                //电话号码 12
//    
// 
//     public lDataLenth = 1221;                                //1 + 66 + 64 + 1000 + 66 + 24
// 
//     public toByteArray():MyByteArray
//     {
//         var result:MyByteArray = new MyByteArray();
//         result.createBuff(this.lDataLenth);
// 
//         result.Append_Byte(this.cbPlatformID); //byte 
// 
//         result.Append_UTF16le(this.szUserUin, 33);//string  //33
//         result.Append_UTF16le(this.szNickName,32);//string  //32
//         result.Append_UTF16le(this.strFaceUrl, 500);
// 
//         result.Append_UTF16le(this.szMachineID, 33);//string   //33
//         result.Append_UTF16le(this.szMobilePhone, 12);//string   //33
//         return result;
//     }
// }
// 
// //升级账号
// export class CMD_UpdateAccountPH
// {
//     public szPassWord:string;   			                //密码 33
//     public szMachineID:string;   			                //机器标识 33
//     public szMobilePhone:string;   			                //电话号码 12
//     public szCheckCode:string;   			                //验证码 7
//     public dwSpreaderGameID:number;   			            //推荐标识 4
// 
//     public lDataLenth = 174;                                //66+ 66 + 24 + 14 + 4
// 
//     public toByteArray():MyByteArray
//     {
//         var result:MyByteArray = new MyByteArray();
//         result.createBuff(this.lDataLenth);
// 
//         result.Append_UTF16le(this.szPassWord, 33);//string   //33
//         result.Append_UTF16le(this.szMachineID, 33);//string   //33
//         result.Append_UTF16le(this.szMobilePhone, 12);//string   //33
//         result.Append_UTF16le(this.szCheckCode, 7);//string   //33
//         result.Append_UInt32(this.dwSpreaderGameID);
//         return result;
//     }
// }
// 
// //跟换机器 重新获取验证码登录，也是登录的命令
// export class CMD_Change_Machine
// {
//     public cbDeviceType:number;   			                //设备类型 1
//     public cbClientType:number;   			                //登录类型（1 creator 2 小游戏）
// 
//     public szMachineID:string;   			                //机器标识 33
//     public szMobilePhone:string;   			                //电话号码 12
//     public szCheckCode:string;   			                //验证码 7
// 
//     
//     public lDataLenth = 106;                                //1 + 24 + 66 +14
// 
//     public toByteArray():MyByteArray
//     {
//         var result:MyByteArray = new MyByteArray();
//         result.createBuff(this.lDataLenth);
// 
//         result.Append_Byte(this.cbDeviceType); //byte
// 
//         result.Append_Byte(this.cbClientType); //byte
// 
//         result.Append_UTF16le(this.szMachineID,33);//string   //33
//         result.Append_UTF16le(this.szMobilePhone,12);//string  //12
//         result.Append_UTF16le(this.szCheckCode,7);//string  //7
//         return result;
//     }
// }
// 
// //账号注册，注册完成会直接登录
// export class CMD_RegisterAccount
// {
//     public cbDeviceType:number;   			                //设备类型 1
//     public cbClientType:number;   			                //登录类型（1 creator 2 小游戏）
// 
//     public szLogonPass:string;   			                //登录密码 33
// 
//     //登录信息
//     public dwSpreaderGameID:number;   			            //推荐标识 4
// 
//     public szMachineID:string;   			                //机器标识 33
//     public szMobilePhone:string;   			                //电话号码 12
//     public szCheckCode:string;   			                //验证码 7
// 
//     
//     public lDataLenth = 176;                                //1 + 66 +4 + 66 + 24 + 14
// 
//     public toByteArray():MyByteArray
//     {
//         var result:MyByteArray = new MyByteArray();
//         result.createBuff(this.lDataLenth);
// 
//         result.Append_Byte(this.cbDeviceType); //byte
// 
//         result.Append_Byte(this.cbClientType); //byte
// 
//         result.Append_UTF16le(this.szLogonPass,33);//string   //33
//         
//         result.Append_Int32(this.dwSpreaderGameID);//dword   //4
// 
//         result.Append_UTF16le(this.szMachineID,33);//string   //33
//         result.Append_UTF16le(this.szMobilePhone,12);//string  //12
//         result.Append_UTF16le(this.szCheckCode,7);//string  //7
//         return result;
//     }
// }
// 
// export class CMD_LogonSucess
// {
//     public wFaceID:number;                                          //头像标识
//     public cbGender:number;                                         //用户性别
//     public dwUserID:number;                                         //用户 I D
//     public dwGameID:number;                                         //游戏 I D
//     public cbPlatformType:number;                                   //type
// 
//     //财富信息
//     // public lUserScore:number;                                       //用户金币
//     // public lUserInsure:number;                                      //用户银行
// 
//     //约战房相关卡
//     public dwLockServerID:number;                                   //锁定房间
//     public dwKindID:number;                                         //游戏类型
//     public cbNewAccount:number;
//     public szNickName:string;                                       //用户昵称
//     public szDeviceToken:string;                                    //token
//     // public szFaceUrl:string                                        //头像地址
//     public szJsonConfig:string;
//     public szUserDataJson:string;
// 
//     // public dwCustomID:number;                                       //自定头像
//     // public szAccounts:string;                                       //用户帐号
//     // public szSign:string                                            //个性签名
//     // public lDiamond:number;                                         //钻石
//     //扩展信息
//     // public cbInsureEnabled:number;                                  //银行使能标识
//     // public cbIsAgent:number;                                        //代理标识
//     // // public cbMoorMachine:number;                                    //锁定机器
//     // public dwSpreaderID:number;                                     //代理ID
//     // public nAwardsTickets:number;
//     // public nFaceUrlLen:number;                                      //头像地址长度
//     // public szIpAdress:string                                        //ip
// 
// 
//     public constructor() {
//     };
// 
//     public read(byte: MyByteArray): CMD_LogonSucess {
//         var result: CMD_LogonSucess = new CMD_LogonSucess();
//         try{
//             result.wFaceID = byte.Pop_Int16();
//             result.cbGender = byte.Pop_Byte();
//             result.dwUserID = byte.Pop_Int32();
//             result.dwGameID = byte.Pop_Int32();
//             result.cbPlatformType = byte.Pop_Byte();
//             // result.lUserScore = byte.Pop_Double();
//             // result.lUserInsure = byte.Pop_Double();
//             result.dwLockServerID = byte.Pop_Int32();
//             result.dwKindID = byte.Pop_Int32();
//             result.cbNewAccount = byte.Pop_Byte();
//             result.szNickName = byte.Pop_String(32);
//             result.szDeviceToken = byte.Pop_String(65);
//             // result.szFaceUrl = byte.Pop_String(512);
//             result.szJsonConfig = byte.Pop_String(512);
//             result.szUserDataJson = byte.Pop_String(512);
//         }catch(e){
//             
//         }
//         
//         return result;
//     }
// }
// 
// export class CMD_QueryShowConfig
// {
//     public szUserID:number;  //自己的id   4
//     public szChannel:string;  //分享者的码   16
// 
// 
//     public lDataLenth = 70;                                //66
// 
// 
//     public constructor() {
//     };
// 
//     public toByteArray():MyByteArray
//     {
//         var result:MyByteArray = new MyByteArray();
//         result.createBuff(this.lDataLenth)
//         result.Append_Int32(this.szUserID);
//         result.Append_UTF16le(this.szChannel,33);//string   //66
// 
//         return result;
//     }
// }
// 
// export class CMD_PlazaShowConfig
// {
// 
// 
//     public szShowConfig:string;
// 
// 
//     public constructor() {
//     };
// 
//     public read(byte: MyByteArray): CMD_PlazaShowConfig 
//     {
//         var result: CMD_PlazaShowConfig = new CMD_PlazaShowConfig();
// 
//         result.szShowConfig = byte.Pop_String(1024)
// 
//         return result;
//     }
// }
// // 登陆失败
// export class CMD_LogonFailure
// {
// 
//     public lResultCode:number;              //错误代码
//     public szDescribeString:string;         //描述信息
// 
//     public constructor()
//     {
// 
//     };
// 
//      public read(byte: MyByteArray): CMD_LogonFailure 
//      {
//         var result:CMD_LogonFailure = new CMD_LogonFailure();
//         result.lResultCode = byte.Pop_Int32();
// 
//         var num:number = (byte.getLength() - 4)/2;
//         result.szDescribeString = byte.Pop_String(num);
//         
//         return result;
//     }
// }
// 
// //升级成功 
// export class CMD_UpdateSuccess
// {
// 
//     public szAccounts:string;                                       //用户帐号
//     public szNickName:string;                                       //用户昵称
//     //财富信息
//     public lUserScore:number;                                       //用户金币
//     public lUserInsure:number;                                      //用户银行
//     public lDiamond:number;                                         //钻石
//     public nAwardsTickets:number;                                   //奖券
// 
//     public constructor()
//     {
// 
//     };
// 
//      public read(byte: MyByteArray): CMD_UpdateSuccess 
//      {
//         var result:CMD_UpdateSuccess = new CMD_UpdateSuccess();
// 
//         result.szAccounts = byte.Pop_String(32);
//         result.szNickName = byte.Pop_String(32);
//         result.lUserScore = byte.Pop_Score();
//         result.lUserInsure = byte.Pop_Double();
//         result.lDiamond = byte.Pop_Int64();
//         result.nAwardsTickets = byte.Pop_Int32();
//         
//         return result;
//     }
// }
// 
// 
// // 升级失败
// export class CMD_UpdateFailure
// {
// 
//     public lResultCode:number;              //错误代码
//     public szDescribeString:string;         //描述信息
// 
//     public constructor()
//     {
// 
//     };
// 
//      public read(byte: MyByteArray): CMD_UpdateFailure 
//      {
//         var result:CMD_UpdateFailure = new CMD_UpdateFailure();
//         result.lResultCode = byte.Pop_Int32();
// 
//         var num:number = (byte.getLength() - 2)/2;
//         result.szDescribeString = byte.Pop_String(num);
//         
//         return result;
//     }
// }
// 
// //跟换机器 重新获取验证码登录，也是登录的命令
// export class msgHead
// {
//     public bIsFinish:boolean;   			                //是否结束 
//     public wItemCount:number;   			                //列表数目 2
// 
//     public constructor()
//     {
// 
//     };
// 
//     public read(byte: MyByteArray): msgHead 
//     {
//         var result:msgHead = new msgHead();
//         result.bIsFinish = byte.Pop_Boolean();
//         result.wItemCount = byte.Pop_Int16();
// 
//         return result;
//     }
// }
// 
// //游戏列表信息
// export class tagGameKindItem
// {
//     public dwKindID:number;   			                    //游戏索引 4
//     public wTypeID:number;   			                    //类型索引 2
//     public nClientVersion:number;   			            //游戏版本 4
//     public nResVersion:number;   			                //资源版本 4
//     public wKindMask:number;   			                    //类型掩码 2
//     public wSortID:number;   			                    //排序索引 2
//     public szKindName:string;   			                //游戏名称 32
//     public szModuleName:string;   			                //模块名称 32
// 
//     
//     public constructor()
//     {
// 
//     };
// 
//      public read(byte: MyByteArray): tagGameKindItem 
//      {
//         var result:tagGameKindItem = new tagGameKindItem();
//         result.dwKindID = byte.Pop_UInt32();
//         result.wTypeID = byte.Pop_Int16();
//         result.nClientVersion = byte.Pop_Int32();
//         result.nResVersion = byte.Pop_Int32();
//         result.wKindMask = byte.Pop_Int16();
//         result.wSortID = byte.Pop_Int16();
// 
//         result.szKindName = byte.Pop_String(32);
//         result.szModuleName = byte.Pop_String(32);
//         
//         return result;
//     }
// }
// 
// //游戏等级配置（新版房间列表）
// export class tagGamelevelOption
// {
//     public wServerID:number;   			                    //serverid 2
//     public dwKindID:number;   			                    //游戏索引 4
//     public dwNodeID:number;
//     public wServerType:number;   			                //房间类型 2
//     public wServerLevel:number;   			                //房间等级 2
//     public lCellScore:number;   			                //单元积分 8
//     public cbEnterMember:number;   			                //进入会员 1
//     public lEnterScore:number;   			                //进入积分 8
//     public dwServerRule:number;   			                //房间规则 4
//     public dwMatchCount:number;
//     public szGameInfomation:string;   			             //桌子数目 32
//     
//     public constructor()
//     {
// 
//     };
// 
//      public read(byte: MyByteArray): tagGamelevelOption 
//      {
//         var result:tagGamelevelOption = new tagGamelevelOption();
//         result.wServerID = byte.Pop_Int16();
//         result.dwKindID = byte.Pop_UInt32();
//         result.dwNodeID = byte.Pop_UInt32();
//         result.wServerType = byte.Pop_Int16();
//         result.wServerLevel = byte.Pop_Int16();
// 
//         result.lCellScore = byte.Pop_Score();
//         result.cbEnterMember = byte.Pop_Byte();
//         result.lEnterScore = byte.Pop_Score();
// 
//         result.dwServerRule = byte.Pop_Int32();
//         result.dwMatchCount = byte.Pop_Byte();
//         result.szGameInfomation = byte.Pop_String(32);
// 
//         return result;
//     }
// }
// 
// 
// //房间详情
// export class tagGameServer
// {
//     public dwKindID:number;   			                    //游戏索引 5
//     public wNodeID:number;   			                    //节点索引 2
//     public wSortID:number;   			                    //排序索引 2
//     public wServerID:number;   			                    //房间索引 2
//     public wServerKind:number;   			                //房间类型 2
//     public wServerType:number;   			                //房间类型 2
//     public wServerLevel:number;   			                //房间等级 2
//     public wServerPort:number;   			                //房间端口 2
// 
//     public lCellScore:number;   			                //单元积分 8
//     public cbEnterMember:number;   			                //进入会员 1
//     public lEnterScore:number;   			                //进入积分 8
// 
//     public dwServerRule:number;   			                //房间规则 4
//     public dwOnLineCount:number;   			                //在线人数 4
//     public dwAndroidCount:number;   			            //机器人数 4
//     public dwFullCount:number;   			                //满员人数 4
// 
//     public szServerAddr:string;   			                //房间名称 32
//     public szServerName:string;   			                //房间名称 32
//     public dwSurportType:number;   			                //支持类型 4
//     public wTableCount:number;   			                //桌子数目 2
// 
//     //配置属性
//     public dwSetPlayerCount:number;   			             //支持类型 4
//     public szGameInfomation:string;   			             //桌子数目 32
// 
//     
//     public constructor()
//     {
// 
//     };
// 
//      public read(byte: MyByteArray): tagGameServer 
//      {
//         var result:tagGameServer = new tagGameServer();
//         result.dwKindID = byte.Pop_UInt32();
//         result.wNodeID = byte.Pop_Int16();
//         result.wSortID = byte.Pop_Int16();
//         result.wServerID = byte.Pop_Int16();
//         result.wServerKind = byte.Pop_Int16();
//         result.wServerType = byte.Pop_Int16();
//         result.wServerLevel = byte.Pop_Int16();
//         result.wServerPort = byte.Pop_Int16();
// 
//         result.lCellScore = byte.Pop_Score();
//         result.cbEnterMember = byte.Pop_Byte();
//         result.lEnterScore = byte.Pop_Score();
// 
//         result.dwServerRule = byte.Pop_Int32();
//         result.dwOnLineCount = byte.Pop_Int32();
//         result.dwAndroidCount = byte.Pop_Int32();
//         result.dwFullCount = byte.Pop_Int32();
// 
// 
//         result.szServerAddr = byte.Pop_String(32);
//         result.szServerName = byte.Pop_String(32);
//         result.dwSurportType = byte.Pop_Int32();
//         result.wTableCount = byte.Pop_Int16();
// 
//         result.dwSetPlayerCount = byte.Pop_Int32();
//         result.szGameInfomation = byte.Pop_String(32);
//         
//         return result;
//     }
// }
