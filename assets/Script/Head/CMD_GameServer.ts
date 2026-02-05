/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
import { ExternalFun } from "../External/ExternalFun";
import { MyByteArray } from "../MyByteArray";

//用户头像
export class CMD_GR_LogonMobile {
    public wGameID: number;                      //游戏标识 2
    public dwProcessVersion: number;             //进程版本 4
    public cbDeviceType: number;                 //设备类型 1
    public wBehaviorFlags: number;               //行为标识 2
    public wPageTableCount: number;              //分页桌数 2
    public dwUserID: number;                     //用户 I D 4

    public szPassword: string;                   //登录密码   33
    public szServerPasswd: string;               //房间密码   33
    public szMachineID: string;                  //机器序列   33

    public lDataLenth = 213;                       //2+4 + 1+ 2 +2 + 4+ 66+ 66+ 66

    public toByteArray(): MyByteArray {
        var result: MyByteArray = new MyByteArray();
        result.createBuff(this.lDataLenth);
        result.Append_Int16(this.wGameID);//word
        result.Append_Int32(this.dwProcessVersion);
        result.Append_Byte(this.cbDeviceType);
        result.Append_Int16(this.wBehaviorFlags);//word
        result.Append_Int16(this.wPageTableCount);//word
        result.Append_Int32(this.dwUserID);

        result.Append_UTF16le(this.szPassword, 33);//string   //33
        result.Append_UTF16le(this.szServerPasswd, 33);//string   //33
        result.Append_UTF16le(this.szMachineID, 33);//string   //33

        return result;
    }
}

//登录成功
export class CMD_GR_LogonSuccess {
    public dwUserRight: number;  //头像标识 2
    public dwMasterRight: number;  //用户 I D 4

    public lDataLenth = 138;                                //8


    public constructor() {
    };

    public read(byte: MyByteArray): CMD_GR_LogonSuccess {
        var result: CMD_GR_LogonSuccess = new CMD_GR_LogonSuccess();
        result.dwUserRight = byte.Pop_UInt32();
        result.dwMasterRight = byte.Pop_UInt32();

        return result;
    }
}


// 登录成功
export class CMD_GR_LogonFinsh {

    public wServerID: number;                   //房间id
    public lMinTableScore: number;              //做桌最小分数
    public lMaxTableScore: number;              //做桌最大分数

    public constructor() {

    };

    public read(byte: MyByteArray): CMD_GR_LogonFinsh {
        var result: CMD_GR_LogonFinsh = new CMD_GR_LogonFinsh();

        result.wServerID = byte.Pop_UInt16();
        result.lMinTableScore = byte.Pop_Score();
        result.lMaxTableScore = byte.Pop_Score();

        return result;
    }
}

// 登录失败
export class CMD_GR_LogonFailure {
    public lErrorCode: number;                   //绑定标志 4
    public dwKindID: number;                     //房间id 4
    public wServerID: number;                   //房间id
    public szDescribeString: string;            //描述信息   33


    public constructor() {

    };

    public read(byte: MyByteArray): CMD_GR_LogonFailure {
        var result: CMD_GR_LogonFailure = new CMD_GR_LogonFailure();
        result.lErrorCode = byte.Pop_Int32();
        result.dwKindID = byte.Pop_UInt32();
        result.wServerID = byte.Pop_UInt16();


        var num: number = (byte.getLength() - 6) / 2;
        result.szDescribeString = byte.Pop_String(num);

        return result;
    }
}

export class CMD_GR_ConfigServer {
    public wTableCount: number;                     //
    public wChairCount: number;                     //
    public wServerLevel: number;                    //
    public wServerType: number;                     //
    public dwServerRule: number;                    //


    public read(byte: MyByteArray): CMD_GR_ConfigServer {
        var result: CMD_GR_ConfigServer = new CMD_GR_ConfigServer();
        result.wTableCount = byte.Pop_Int16();
        result.wChairCount = byte.Pop_UInt16();
        result.wServerLevel = byte.Pop_UInt16();
        result.wServerType = byte.Pop_UInt16();
        result.dwServerRule = byte.Pop_UInt16();

        return result;
    }
}

////////////////////////////////////////////////task///////////////////////////////
export class CMD_TaskReward {
    public wTaskID: number;                       //礼包 I D 4
    //public szMachineID:string;


    public lDataLenth = 2;                                //4

    public constructor() {
    };

    public toByteArray(): MyByteArray {
        var result: MyByteArray = new MyByteArray();
        result.createBuff(this.lDataLenth);

        result.Append_Int16(this.wTaskID);
        return result;
    }
}
//任务信息
export class CMD_TaskInfo {
    public wTaskCount;                                                        //任务数量
    public read(byte: MyByteArray): CMD_TaskInfo {
        var result: CMD_TaskInfo = new CMD_TaskInfo();
        result.wTaskCount = byte.Pop_Int16();

        return result;
    }
};
export class tagTaskParameter {
    public wTaskID: number;                         //
    public wTaskType: number;                       //
    public wTaskObject: number;                     //
    public dwKindID: number;                        //
    public wServerType: number;
    public wServerLevel: number;                       //


    public wTaskProgress: number;                   //
    public cbTaskStatus: number;                    //
    public wTimeType: number;                       //
    public dwAwardType: number;                     //
    public szAwardValue: string;                    //
    public szTaskName: string;                      //
    public szTaskDescribe: string;                  //


    public read(byte: MyByteArray): tagTaskParameter {
        var result: tagTaskParameter = new tagTaskParameter();
        result.wTaskID = byte.Pop_UInt16();
        result.wTaskType = byte.Pop_UInt16();
        result.wTaskObject = byte.Pop_UInt16();
        result.dwKindID = byte.Pop_UInt32();
        result.wServerType = byte.Pop_UInt32();
        result.wServerLevel = byte.Pop_UInt16();
        result.wTaskProgress = byte.Pop_UInt16();
        result.cbTaskStatus = byte.Pop_Byte();
        result.wTimeType = byte.Pop_UInt16();
        result.dwAwardType = byte.Pop_UInt32();
        result.szAwardValue = byte.Pop_String(100);
        result.szTaskName = byte.Pop_String(200);
        result.szTaskDescribe = byte.Pop_String(200);
        return result;
    }
}

export class CMD_TaskResult {
    public bSuccessed: boolean;
    public wCommandID: number;
    public wTaskID: number;
    public lCurrScore: number;
    public lCurrInsure: number;
    public lAwardScore: number;
    public szNotifyContent: string;

    public read(byte: MyByteArray): CMD_TaskResult {
        var result: CMD_TaskResult = new CMD_TaskResult();
        result.bSuccessed = byte.Pop_Boolean();
        result.wCommandID = byte.Pop_Int16();
        result.wTaskID = byte.Pop_Int16();
        result.lCurrScore = byte.Pop_Score();
        result.lCurrInsure = byte.Pop_Double();
        result.lAwardScore = byte.Pop_Score();
        result.szNotifyContent = byte.Pop_String(128);
        return result;
    }
}

export class CMD_SpreaterReword {
    public dwSpreaterID: number;
    public lDataLenth = 4;
    public toByteArray(): MyByteArray {
        var result: MyByteArray = new MyByteArray();
        result.createBuff(this.lDataLenth);
        result.Append_Int32(this.dwSpreaterID);
        return result;
    }
}

export class CMD_SPreaterRewordResult {
    public bSuccessed: boolean;
    public lScore: number;
    public lInsureScore: number;
    public lRewordScore: number;
    public szNotifyContent: string;
    public read(byte: MyByteArray): CMD_SPreaterRewordResult {
        var result: CMD_SPreaterRewordResult = new CMD_SPreaterRewordResult();
        result.bSuccessed = byte.Pop_Boolean();
        result.lScore = byte.Pop_Score();
        result.lInsureScore = byte.Pop_Score();
        result.lRewordScore = byte.Pop_Score();
        result.szNotifyContent = byte.Pop_String(128);
        return result;
    }

}

//绑定mobile
export class CMD_CS_BindMobile {
    public dwUserID: number;
    public szMobile: string;
    public szCheckCode: string;
    public szChannel: string;
    public szMachineID: string;
    public lDataLenth: number = 4 + 32 + 24 + 66 + 66;
    public toByteArray(): MyByteArray {
        var result: MyByteArray = new MyByteArray();
        result.createBuff(this.lDataLenth);
        result.Append_Int32(this.dwUserID);
        result.Append_UTF16le(this.szMobile, 16);
        result.Append_UTF16le(this.szCheckCode, 12);
        result.Append_UTF16le(this.szChannel, 33);
        result.Append_UTF16le(this.szMachineID, 33);
        return result;
    }

}
export class CMD_SC_BlindMobile {
    public cbResult: number;
    public szNotifyContent: string;
    public read(byte: MyByteArray): CMD_SC_BlindMobile {
        var result: CMD_SC_BlindMobile = new CMD_SC_BlindMobile();
        result.cbResult = byte.Pop_Byte();
        result.szNotifyContent = byte.Pop_String(128);
        return result;
    }

}

////////////////////////////////////////////////////////////////////////////////////////

//----------------------------------------------------------框架命令---------------------------------------------------------//
//互动道具消息头
export class tagInterPropertyHead {
    public bFinish: boolean;
    public wItemCount: number;

    public constructor() {

    };

    public read(byte: MyByteArray): tagInterPropertyHead {
        var result: tagInterPropertyHead = new tagInterPropertyHead();
        result.bFinish = byte.Pop_Boolean();
        result.wItemCount = byte.Pop_Int16();

        return result;
    }
}

//互动道具
export class tagInterPropertyItem {
    public dwPropertyID: number;//道具标识
    public cbExchangeType: number;//兑换类型
    public lDiamondRatio: number;//钻石比率
    public lGoldRatio: number;//金币比率
    public dwSortID: number;//排序标识
    public szName: string;//道具名称
    public szRegulation: string;//使用信息

    public constructor() {

    };

    public read(byte: MyByteArray): tagInterPropertyItem {
        var result: tagInterPropertyItem = new tagInterPropertyItem();
        result.dwPropertyID = byte.Pop_Int32();
        result.cbExchangeType = byte.Pop_Byte();
        result.lDiamondRatio = byte.Pop_Double();
        result.lGoldRatio = byte.Pop_Double();
        result.dwSortID = byte.Pop_Int32();
        result.szName = byte.Pop_String(32);
        result.szRegulation = byte.Pop_String(128);

        return result;
    }
}

//在线人数消息头
export class SUB_S_SendOnlieCount {
    public dwKindID: number;
    //public wServerType: number;
    public wItemCount: number;


    public constructor() {

    };

    public read(byte: MyByteArray): SUB_S_SendOnlieCount {
        var result: SUB_S_SendOnlieCount = new SUB_S_SendOnlieCount();
        result.dwKindID = byte.Pop_UInt32();
        //result.wServerType = byte.Pop_Int16();
        result.wItemCount = byte.Pop_Int16();

        return result;
    }
}

//在线人数
export class tagOnlineInfoServer {
    public wServerlevel: number;
    public dwOnlineCount: number;

    public constructor() {

    };

    public read(byte: MyByteArray): tagOnlineInfoServer {
        var result: tagOnlineInfoServer = new tagOnlineInfoServer();
        result.wServerlevel = byte.Pop_UInt16();
        result.dwOnlineCount = byte.Pop_UInt32();

        return result;
    }
}

//使用互动道具
export class CMD_GR_S_UseInterProperty {
    public wUserID: number;
    public wTargetUserID: number;
    public dwInterID: number;

    public constructor() {

    };

    public read(byte: MyByteArray): CMD_GR_S_UseInterProperty {
        var result: CMD_GR_S_UseInterProperty = new CMD_GR_S_UseInterProperty();
        result.wUserID = byte.Pop_Int16();
        result.wTargetUserID = byte.Pop_Int16();
        result.dwInterID = byte.Pop_Int32();

        return result;
    }
}

//用户聊天
export class CMD_GF_C_UserChat {
    public wChatLength: number;                      //内容长度 2
    public dwChatColor: number;                      //颜色 4
    public dwTargerUserID: number;                   //目标用户id I D 4

    public szChatString: string;                     //聊天内容   128


    public lDataLenth = 266;                       //2+4 + 4+ 256

    public toByteArray(): MyByteArray {
        var result: MyByteArray = new MyByteArray();
        result.createBuff(this.lDataLenth);
        result.Append_Int16(this.wChatLength);//word
        result.Append_Int32(this.dwChatColor);
        result.Append_Int32(this.dwTargerUserID);

        result.Append_UTF16le(this.szChatString, 128);//string   //128

        return result;
    }
}

//用户表情
export class CMD_GF_C_UserExpression {
    // public wItemIndex: number;                      //内容长度 2
    // public dwTargerUserID: number;                   //目标用户id I D 4
    // public lDataLenth = 6;                       //2+4

    // public toByteArray(): MyByteArray {
    //     var result: MyByteArray = new MyByteArray();
    //     result.createBuff(this.lDataLenth);
    //     result.Append_Int16(this.wItemIndex);//word
    //     result.Append_Int32(this.dwTargerUserID);


    //     return result;
    // }
    public wItemIndex: number;                      //索引
    public dwTargerUserID: number;                   //目标用户id I D 4
    // only index
    public lDataLenth = 2;                       //2+4

    public toByteArray(): MyByteArray {
        var result: MyByteArray = new MyByteArray();
        result.createBuff(this.lDataLenth);
        result.Append_Int16(this.wItemIndex);//word
        // result.Append_Int32(this.dwTargerUserID);


        return result;
    }

    // gift
    public toByteArrayNew():MyByteArray{
        var result: MyByteArray = new MyByteArray();
        result.createBuff(6);
        result.Append_Int16(this.wItemIndex);//word
        result.Append_Int32(this.dwTargerUserID);


        return result;
    }

}

// 用户聊天 only 2
export class CMD_GF_S_UserChat {
    // public wChatLength: number;                      //内容长度 2
    // public dwChatColor: number;                      //颜色 4
    // public dwSendUserID: number;                     //目标用户id I D 4
    // public dwTargerUserID: number;                   //接收用户id I D 4

    // public szChatString: string;                     //聊天内容   128

    // public szNick: string;                           //昵称 


    public dwSendUserID: number;                     //目标用户id I D 4
    public wItemIndex:number;

    public constructor() {

    };

    public read(byte: MyByteArray): CMD_GF_S_UserChat {
        var result: CMD_GF_S_UserChat = new CMD_GF_S_UserChat();

        // result.wChatLength = byte.Pop_UInt16();
        // result.dwChatColor = byte.Pop_UInt32();
        result.dwSendUserID = byte.Pop_UInt32();
        result.wItemIndex = byte.Pop_UInt16();
        // result.dwTargerUserID = byte.Pop_UInt32();

        // var num: number = (byte.getLength() - 14) / 2;
        // result.szChatString = byte.Pop_String(num);

        return result;
    }
}


// 用户表情
export class CMD_GF_S_UserExpression {
    // public wItemIndex: number;                      //内容长度 2
    // public dwSendUserID: number;                     //目标用户id I D 4
    // public dwTargerUserID: number;                   //接收用户id I D 4

    // public szNick: string;                           //昵称 

    // public constructor() {

    // };

    // public read(byte: MyByteArray): CMD_GF_S_UserExpression {
    //     var result: CMD_GF_S_UserExpression = new CMD_GF_S_UserExpression();
    //     result.wItemIndex = byte.Pop_UInt16();
    //     result.dwSendUserID = byte.Pop_UInt32();
    //     result.dwTargerUserID = byte.Pop_UInt32();

    //     return result;
    // }
    public wItemIndex: number;                      //内容长度 2
    public dwSendUserID: number;                     //目标用户id I D 4
    public dwTargerUserID: number;                   //接收用户id I D 4

    public constructor() {

    };

    public read(byte: MyByteArray): CMD_GF_S_UserExpression {
        var result: CMD_GF_S_UserExpression = new CMD_GF_S_UserExpression();
        result.wItemIndex = byte.Pop_UInt16();
        result.dwSendUserID = byte.Pop_UInt32();
        result.dwTargerUserID = byte.Pop_UInt32();

        return result;
    }
}


export class CMD_Enter_GameServer {
    public dwKindID: number;   			                //游戏类型 4
    public wSercerLevel: number;   			            //房间等级 4
    public wServerID: number;                           //id
    public wServerType: number;                         //type
    public dNodeID: number;

    public lDataLenth = 20;                                //2

    public toByteArray(): MyByteArray {
        var result: MyByteArray = new MyByteArray();
        result.createBuff(this.lDataLenth);

        result.Append_UInt32(this.dwKindID); //dword
        result.Append_Int32(this.wServerType); //dword
        result.Append_Int32(this.wSercerLevel); //dword
        result.Append_Int32(this.wServerID); //dword
        result.Append_Int32(this.dNodeID); //dword

        return result;
    }
}

export class CMD_Enter_GameServerByServerID {
    public wServerID: number;   			                //房间索引 2

    public lDataLenth = 2;                                //2

    public toByteArray(): MyByteArray {
        var result: MyByteArray = new MyByteArray();
        result.createBuff(this.lDataLenth);

        result.Append_Int16(this.wServerID); //word

        return result;
    }
}

export class CMD_Get_GameRecord {
    public dwKindID: number;
    public lDataLenth = 4;

    public toByteArray(): MyByteArray {
        var result: MyByteArray = new MyByteArray();
        result.createBuff(this.lDataLenth);
        result.Append_UInt32(this.dwKindID);
        return result;
    }

}

//用户信息
export class tagIMUserInfo {
    public dwUserID: number;
    public dwGameID: number;
    public cbGender: number;
    public cbUserStatus: number;
    public szNickName: string;

    public lUserScore: number;
    public lUserInsure: number;
    public lDiamond: number;
    public nAwardsTicket: number;

    public dwCustomID: number;
    public wFaceID: number;
    public wFaceLength: number;
    public strFaceUrl: string;

    public constructor() {

    };

    public read(byte: MyByteArray): tagIMUserInfo {
        var result: tagIMUserInfo = new tagIMUserInfo();
        result.dwUserID = byte.Pop_UInt32();
        result.dwGameID = byte.Pop_UInt32();
        result.cbGender = byte.Pop_Byte();
        result.cbUserStatus = byte.Pop_Byte();
        result.szNickName = byte.Pop_String(32);

        result.lUserScore = byte.Pop_Score();
        result.lUserInsure = byte.Pop_Double();
        result.lDiamond = byte.Pop_Int64();
        result.nAwardsTicket = byte.Pop_UInt32();

        result.dwCustomID = byte.Pop_UInt32();
        result.wFaceID = byte.Pop_UInt16();
        result.wFaceLength = byte.Pop_UInt16();

        result.strFaceUrl = byte.Pop_String(result.wFaceLength);

        return result;
    }
}
export class SUB_S_SendUserScoreInfo {
    public dwUserID;
    public lUserScore;
    public lUserInsure;
    public read(byte: MyByteArray): SUB_S_SendUserScoreInfo {
        var result: SUB_S_SendUserScoreInfo = new SUB_S_SendUserScoreInfo();
        result.dwUserID = byte.Pop_UInt32();
        result.lUserScore = byte.Pop_Score();
        result.lUserInsure = byte.Pop_Score();
        return result;
    }
}

// 用户信息
export class tagMobileUserInfoHead {
    public dwGameID: number;                     //内容长度 4
    public dwUserID: number;                     //用户id I D 4
    public wFaceID: number;                      //头像id I D 2
    public dwCustomID: number;                   //自定标识
    //用户属性
    public cbGender: number;                      //用户性别 1
    public cbMemberOrder: number;                 //会员等级 1
    public wTableID: number;                 //桌子索引 2
    public wChairID: number;                 //椅子索引 2
    public cbUserStatus: number;                 //用户状态 1
    public lScore: number;                 //用户分数 8
    // public lGrade: number;                  //成绩
    // public dBeans: number;                 //用户游戏豆 8
    //游戏信息
    public dwWinCount: number;                 //胜利盘数 4
    public dwLostCount: number;                 //失败盘数 4
    public dwDrawCount: number;                 //和局盘数 4
    public dwFleeCount: number;                 //逃跑盘数 4
    // public dwExperience: number;                 //用户经验 4
    // public lIntegralCount: number;                 //积分总数 8

    //代理信息
    // public dwAgentID: number;                 //代理ID 4
    // public dwIpAddress: number;                 //ip地址 4
    public szNickName: string;
    public szFaceUrl: string;

    public constructor() {

    };

    public read(byte: MyByteArray): tagMobileUserInfoHead {

        var result: tagMobileUserInfoHead = new tagMobileUserInfoHead();
        result.dwGameID = byte.Pop_UInt32();
        result.dwUserID = byte.Pop_UInt32();

        // todo
        result.wFaceID = byte.Pop_UInt16();
        result.dwCustomID = byte.Pop_UInt32();

        result.szNickName = byte.Pop_String(32);
        result.cbGender = byte.Pop_Byte();
        result.cbMemberOrder = byte.Pop_Byte();
        
        result.wTableID = byte.Pop_UInt16();
        result.wChairID = byte.Pop_UInt16();
        result.cbUserStatus = byte.Pop_Byte();
        result.lScore = byte.Pop_Double();

        result.dwWinCount = byte.Pop_UInt32();
        result.dwLostCount = byte.Pop_UInt32();
        result.dwDrawCount = byte.Pop_UInt32();
        result.dwFleeCount = byte.Pop_UInt32();

        result.szFaceUrl = byte.Pop_String(32);

        return result;
    }
}

//用户状态
export class tagUserStatus {
    public dwUserID: number;                         //用户id I D 4
    public wTableID: number;                         //桌子索引 2
    public wChairID: number;                         //桌子索引 2
    public cbUserStatus: number;                     //用户状态 1

    public constructor() {

    };

    public read(byte: MyByteArray): tagUserStatus {
        var result: tagUserStatus = new tagUserStatus();
        result.dwUserID = byte.Pop_UInt32();
        result.wTableID = byte.Pop_UInt16();
        result.wChairID = byte.Pop_UInt16();
        result.cbUserStatus = byte.Pop_Byte();

        return result;
    }
}

//用户分数
export class tagMobileUserScore {
    public dwUserID: number;                     //用户id I D 4
    public lScore: number;                       //用户分数 8
    // public lGrade: number;                       //

    // //游戏信息
    public dwWinCount: number;                   //胜利盘数 4
    public dwLostCount: number;                  //失败盘数 4
    public dwDrawCount: number;                  //和局盘数 4
    public dwFleeCount: number;                  //逃跑盘数 4

    // public dwExperience: number;                 //用户经验 4

    public constructor() {

    };

    public read(byte: MyByteArray): tagMobileUserScore {
        var result: tagMobileUserScore = new tagMobileUserScore();
        result.dwUserID = byte.Pop_UInt32();
        result.lScore = byte.Pop_Double();

        // result.lGrade = byte.Pop_Double();
        result.dwWinCount = byte.Pop_UInt32();
        result.dwLostCount = byte.Pop_UInt32();
        result.dwDrawCount = byte.Pop_UInt32();
        result.dwFleeCount = byte.Pop_UInt32();

        // result.dwExperience = byte.Pop_UInt32();
        return result;
    }
}

// 请求失败
export class CMD_GR_Request_Failure {

    public lResultCode: number;              //错误代码
    public szDescribeString: string;         //描述信息

    public constructor() {

    };

    public read(byte: MyByteArray): CMD_GR_Request_Failure {
        var result: CMD_GR_Request_Failure = new CMD_GR_Request_Failure();
        result.lResultCode = byte.Pop_Int32();

        var num: number = (byte.getLength() - 2) / 2;
        result.szDescribeString = byte.Pop_String(num);

        return result;
    }
}
export class CMD_GR_S_ChangeSitResult{
    public cbSucess: number;              //错误代码
    public read(byte: MyByteArray): CMD_GR_S_ChangeSitResult {
        var result: CMD_GR_S_ChangeSitResult = new CMD_GR_S_ChangeSitResult();
        result.cbSucess = byte.Pop_Byte();
        return result;
    }
}


//系统消息
export class CMD_GF_C_LockServerID {
    public dwKindID: number;                              //锁房kind   4
    public wServer: number;                              //锁房ID   2
    public wLength: number;                              //消息长度   2
    public szContent: string;                            //消息内容 1024

    public read(byte: MyByteArray): CMD_GF_C_LockServerID {
        var result: CMD_GF_C_LockServerID = new CMD_GF_C_LockServerID();
        result.dwKindID = byte.Pop_UInt32();
        result.wServer = byte.Pop_UInt16();
        result.wLength = byte.Pop_UInt16();
        result.szContent = byte.Pop_String(result.wLength);

        return result;
    }
}


//系统消息
export class CMD_CS_S_SystemMessage {
    public wType: number;                                //消息类型   2
    public wLength: number;                               //消息长度   2
    public szContent: string;                     //喇叭内容 128

    public read(byte: MyByteArray): CMD_CS_S_SystemMessage {
        var result: CMD_CS_S_SystemMessage = new CMD_CS_S_SystemMessage();
        result.wType = byte.Pop_UInt16();
        result.wLength = byte.Pop_UInt16();
        result.szContent = byte.Pop_String(result.wLength);

        return result;
    }
}

//错误消息
export class CMD_Error_Info {
    public dwErrorCode: number;                   //消息类型   4
    public wMainCmdID: number;                    //主消息码   2
    public wSubCmdID: number;                     //子消息码   2
    public wType: number;                         //操作类型   2
    public wDescribeSize: number;                 //附加字符串大小   2
    public seDes: string;                         //附加字符串(大小为0时，没有)


    public read(byte: MyByteArray): CMD_Error_Info {
        var result: CMD_Error_Info = new CMD_Error_Info();
        result.dwErrorCode = byte.Pop_UInt32();
        result.wMainCmdID = byte.Pop_UInt16();
        result.wSubCmdID = byte.Pop_UInt16();
        result.wType = byte.Pop_UInt16();
        result.wDescribeSize = byte.Pop_UInt16();
        if (result.wDescribeSize > 0) {
            result.seDes = byte.Pop_String(result.wDescribeSize / 2);
        }
        else {
            result.seDes = "";
        }
        return result;
    }
}


//比赛模式
export class CMD_GR_NormalMatch_Info {
    public cbTotalPlayCount: number; //总局数
    public cbCurPlayCount: number;   //当前局数
    public cbEntryFee: number;       //门票
    public cbPond: number;           //奖池
    public read(byte: MyByteArray): CMD_GR_NormalMatch_Info {
        var result: CMD_GR_NormalMatch_Info = new CMD_GR_NormalMatch_Info();
        result.cbTotalPlayCount = byte.Pop_Byte();
        result.cbCurPlayCount = byte.Pop_Byte();
        result.cbEntryFee = byte.Pop_Double();
        result.cbPond = byte.Pop_Double();
        return result;
    }
}

export class CMD_GR_MATCH_RESULT {
    public lGold: number;        //金币奖励
    public wMatchRank: number;   //比赛名次
    //public szNickName:Array<string> = [];

    public read(byte: MyByteArray): CMD_GR_MATCH_RESULT {
        var result: CMD_GR_MATCH_RESULT = new CMD_GR_MATCH_RESULT();
        result.lGold = byte.Pop_Double();
        result.wMatchRank = byte.Pop_Int16();
        return result;
    }
}

// new------------------------
export class CMD_LoginGameMsg {
    public m_kindId: number;
    public m_kindVersion = 101122049;
    public m_deviceType = 0x10;
    public m_userID;
    public szDynamicPass;
    public szRoomPasswd = "";
    public szMachine;



    public toByteArray(): MyByteArray {
        var result: MyByteArray = new MyByteArray();
        result.createBuff(213);

        result.Append_UInt16(this.m_kindId);
        result.Append_UInt32(this.m_kindVersion);
        result.Append_Byte(this.m_deviceType);
        //这个字段不知道 是啥？
        result.Append_UInt16(0x0011);
        result.Append_UInt16(255);

        result.Append_UInt32(this.m_userID);
        result.Append_String_new(this.szDynamicPass, 33);
        result.Append_String_new(this.szRoomPasswd, 33);
        result.Append_String_new(this.szMachine, 33);

        return result;

    }
}
