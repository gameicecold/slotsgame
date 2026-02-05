
// /**
//  * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
//  */
// // import { JZGame } from "../../proto/login/logicServer";
// import { BaseFrame } from "../BaseFrame";
// import LoadingLayer from "../Client/LoadingLayer";
// import { ExternalFun } from "../External/ExternalFun";
// import { HeartManager } from "../External/HeartManager";
// import { md5 } from "../External/md5";
// import { MultiPlatform } from "../External/MultiPlatform";
// import { UMEventMgr } from "../External/UMEventMgr";
// import GameTool from "../Game/GameTool";
// import { CMD_Define } from "../Head/CMD_Define";
// import { SUB_S_SendOnlieCount, tagOnlineInfoServer, tagIMUserInfo, SUB_S_SendUserScoreInfo, tagInterPropertyHead, tagInterPropertyItem } from "../Head/CMD_GameServer";
// import { CMD_Logon_PHONE_NEW, CMD_Logon_PHONE, CMD_QueryShowConfig, CMD_LogonVisitor, CMD_LogonAccounts, CMD_LogonToken2, CMD_LogonOtherPlatform, CMD_RegisterAccount, CMD_ModifyPassword, CMD_UpdateAccountPH, CMD_UpdateAccountWX, CMD_LogonSucess, CMD_LogonFailure, CMD_UpdateSuccess, CMD_UpdateFailure, msgHead, tagGameKindItem, tagGamelevelOption, CMD_Logon_AllOne, CMD_Logon_AllOneNew } from "../Head/CMD_Logon";
// import { tagTotalGameRecord, hallGameRecord, tagServerGameRecord, CMD_GP_PropertList, tagPropertyItem } from "../Head/CMD_Property";
// import { MyByteArray } from "../MyByteArray";
// import { HttpMgr } from "../Net/HttpMgr";
// import { GameFrameEngine } from "./GameFrameEngine";
// import { GlobalUserItem, LogonInfo } from "./GlobalUserItem";
// import { KoEventConf } from "./HallConst";
// import { PublicDefine } from "./PublicDefine";
// import SceneManager from "./SceneManager";




// export class LogonFrame {
//    public m_angentServerList = [];
//    public _tempAllRoom = [];

//    public _wServerCount = 0
//    public _wOnlineServerID = [];
//    public _OnlineInfo = [];

//    public _viewFrame = null;

//    public m_Socket = null;


//    //实现单例
//    //注意，MultiPlatform是要替换成你自己实现的子类 这里没有实际的作用
//    private static instance: LogonFrame = null;
//    /**
//     * 获取实例的静态方法实例
//     * @return
//     *
//     */
//    public static getInstance(): LogonFrame {
//       if (null == this.instance) {
//          this.instance = new LogonFrame();
//       }
//       this.instance.onInitData()
//       return this.instance;
//    }

//    public constructor() {
//    }

//    public setViewFrame(viewFrame: any) {
//       this._viewFrame = viewFrame
//    }

//    public getViewFrame(): any {
//       return this._viewFrame;
//    }

//    //初始化数据
//    onInitData() {
//       this.m_angentServerList = [];
//       this._tempAllRoom = [];

//       this._wServerCount = 0
//       this._wOnlineServerID = [];
//       this._OnlineInfo = [];


//       this.m_Socket = BaseFrame.getInstance();
//       // 登录没用到 tcp
//       // ExternalFun.getEventCenter().on("GameMsg", this.onMessageEvent, this);
//    }
//    //有时间整合
//    ///////////////////////////////proto登录////////////////////////////
//    onLogonPhoneProto(szMachineID: string, szMobilePhone: string, szCode: string) {

//       // let extendsContent = {
//       //    mobile: szMobilePhone,
//       //    checkcode: szCode,
//       //    szMachineID: szMachineID,
//       //    proto:"1",
//       // }
//       // let device

//       // let login = {
//       //    logonType: JZGame.Auth.LogonType.MOBILE,
//       //    clientKindType: GlobalUserItem.getDeviceType(),
//       //    device:  MultiPlatform.getInstance().getUUID(),
//       //    channel: GlobalUserItem.channelCode,
//       //    reffer:  MultiPlatform.getInstance().getReferrer(),
//       //    deviceType: "",
//       //    ip: GlobalUserItem.szIpAdress,
//       //    ver: PublicDefine.Version,
//       //    "extends": extendsContent
//       // }
//       // GlobalUserItem.listPropInfo = [];
//       // GlobalUserItem.hallGameRecord = [];

//       // //记录登录信息
//       // GlobalUserItem.nLogonPlatfrom = PublicDefine.PlatformID_PHONE;
//       // LogonInfo.logonAccount = szMobilePhone;
//       // cc.sys.localStorage.setItem("logonAccount", LogonInfo.logonAccount);
//       // LogonInfo.logonMachineID = szMachineID;
//       // LogonInfo.checkCode = szCode;

      
//       // this.ProtoLogon(login)
//       // SceneManager.getInstance().showWaitLayer(PublicDefine.SHOWWAIT_MAXTIME);

//    }
//    ///////////////////////////////proto登录////////////////////////////
//    onLogonTokenProto(token: string, szMachineID: string = "") {

//       // let extendsContent = {
//       //    token: token,
//       //    szMachineID: szMachineID,
//       //    proto:"1",
//       // }

//       // let login = {
//       //    logonType: JZGame.Auth.LogonType.TOKEN,
//       //    clientKindType: GlobalUserItem.getDeviceType(),
//       //    device:  MultiPlatform.getInstance().getUUID(),
//       //    channel: GlobalUserItem.channelCode,
//       //    reffer:  MultiPlatform.getInstance().getReferrer(),
//       //    deviceType: "",
//       //    ip: GlobalUserItem.szIpAdress,
//       //    ver: PublicDefine.Version,
//       //    "extends": extendsContent
//       // }
//       // this.ProtoLogon(login)
//       // SceneManager.getInstance().showWaitLayer(PublicDefine.SHOWWAIT_MAXTIME);

//    }



//    onLogonVisitorProto(szMachineID: string) {

//       // let extendsContent = {
//       //    szMachineID: szMachineID,

//       // }
//       // let login = {
//       //    logonType: JZGame.Auth.LogonType.VISITOR,
//       //    clientKindType: GlobalUserItem.getDeviceType(),
//       //    device:  MultiPlatform.getInstance().getUUID(),
//       //    channel: GlobalUserItem.channelCode,
//       //    reffer: MultiPlatform.getInstance().getReferrer(),
//       //    deviceType: "",
//       //    ip: GlobalUserItem.szIpAdress,
//       //    ver: PublicDefine.Version,
//       //    "extends": extendsContent
//       // }
//       // GlobalUserItem.listPropInfo = [];
//       // GlobalUserItem.hallGameRecord = [];
//       // GlobalUserItem.nLogonPlatfrom = PublicDefine.PlatformID_VISITOR;
//       // LogonInfo.logonAccount = szMachineID;
//       // // cc.sys.localStorage.setItem("logonType",LogonInfo.logonType);
//       // cc.sys.localStorage.setItem("logonAccount", LogonInfo.logonAccount);
//       // LogonInfo.logonMachineID = szMachineID;


//       // this.ProtoLogon(login)
//       // SceneManager.getInstance().showWaitLayer(PublicDefine.SHOWWAIT_MAXTIME);


//    }
//    onLogonFBProto(PlatformID) {
//       // var wechatInfo: Object = GlobalUserItem.faceBookInfo;
//       // let extendsContent = {
//       //    // facke: wechatInfo["openid"],
//       //    // token: wechatInfo["unionid"],
//       //    token:  GlobalUserItem.faceBookInfo["token"],
//       //    package: GlobalUserItem.androidpackageName,
//       //    proto:"1",
//       // }

//       // let login = {
//       //    logonType: JZGame.Auth.LogonType.FACEBOOK,
//       //    clientKindType: GlobalUserItem.getDeviceType(),
//       //    device:  MultiPlatform.getInstance().getUUID(),
//       //    channel: GlobalUserItem.channelCode,
//       //    reffer: MultiPlatform.getInstance().getReferrer(),
//       //    deviceType: "",
//       //    ip: GlobalUserItem.szIpAdress,
//       //    ver: PublicDefine.Version,
       
//       //    "extends": extendsContent
//       // }
//       // this.ProtoLogon(login)
//       // SceneManager.getInstance().showWaitLayer(PublicDefine.SHOWWAIT_MAXTIME);

//    }

//    // ProtoLogon(login) {
//    //    let msg = JZGame.Auth.create(login);
//    //    let buffer = JZGame.Auth.encode(msg).finish();//编码
//    //    //Uint8Array 转 ArrayBuffer
//    //    let data = buffer.buffer.slice(buffer.byteOffset, buffer.byteOffset + buffer.byteLength);

//    //    this.m_Socket.SendData2(CMD_Define.MDM_MB_LOGON, CMD_Define.SUB_LOGON_PROTO, data, data.byteLength);
//    // }


//    // onTokenLogon2(token: string, szMachineID: string = "") {
//    //    var data: CMD_LogonToken2 = new CMD_LogonToken2();
//    //    //data.cbDeviceType = 17;
//    //    data.cbDeviceType = 2;
//    //    data.szMachineID = szMachineID;
//    //    data.cbClientAppID = GlobalUserItem.bigFunAppid;
//    //    data.cbClientType = cc.sys.platform == cc.sys.WECHAT_GAME ? 2 : 1;//;
//    //    data.szDeviceToken = token;
//    //    data.szChannel = GlobalUserItem.channelCode;
//    //    this.m_Socket.SendData(CMD_Define.MDM_MB_LOGON, CMD_Define.SUB_LOGON_TOKEN_WITHCHANNEL, data.toByteArray(), data.lDataLenth);
//    //    if (GlobalUserItem.SCENE_TAG == PublicDefine.SCENE_TAG_GAME) {
//    //       SceneManager.getInstance().showWaitLayer(PublicDefine.SHOWWAIT_MAXTIME, 0);
//    //    } else {
//    //       SceneManager.getInstance().showWaitLayer(PublicDefine.SHOWWAIT_MAXTIME, 1);
//    //    }
//    // }

//    ////////////////////////////////////////新的登录方式（old）/////////////////////////////////////////
//    onLogonPhoneNew(szMachineID: string, szMobilePhone: string, szCode: string) {
//       cc.log("发送登录new");
//       var data: CMD_Logon_PHONE_NEW = new CMD_Logon_PHONE_NEW();
//       data.cbDeviceType = GlobalUserItem.getDeviceType();
//       data.cbPlatformID = PublicDefine.PlatformID_PHONE;
//       data.szUserUin = szMobilePhone;
//       data.szMachineID = szMachineID;
//       data.szMobilePhone = szMobilePhone;
//       data.cbClientAppID = GlobalUserItem.bigFunAppid;
//       data.cbClientType = cc.sys.platform == cc.sys.WECHAT_GAME ? 2 : 1;
//       data.szCode = szCode;
//       data.szChannel = GlobalUserItem.channelCode;

//       data.szAdID = GlobalUserItem.aaid;
//       data.szIP = GlobalUserItem.szIpAdress;
//       data.szreserved1 = MultiPlatform.getInstance().getReferrer();
//       this.m_Socket.SendData(CMD_Define.MDM_MB_LOGON, CMD_Define.SUB_MB_LOGON_PHONE, data.toByteArray(), data.lDataLenth);
//       // GlobalUserItem.listGameInfo = [];
//       // GlobalUserItem.listRoomInfo = [];
//       GlobalUserItem.listPropInfo = [];
//       GlobalUserItem.hallGameRecord = [];

//       //记录登录信息
//       GlobalUserItem.nLogonPlatfrom = PublicDefine.PlatformID_PHONE;
//       LogonInfo.logonAccount = szMobilePhone;
//       cc.sys.localStorage.setItem("logonAccount", LogonInfo.logonAccount);
//       LogonInfo.logonMachineID = szMachineID;
//       LogonInfo.checkCode = szCode;
//       SceneManager.getInstance().showWaitLayer(PublicDefine.SHOWWAIT_MAXTIME);
//    }

//    onLogonVisitorAllOne(szMachineID: string = ""){
//       // this.onLogonBase(PublicDefine.PlatformID_VISITOR,szMachineID,szMachineID,"","","");
//       MultiPlatform.getInstance().setAFEvent("guestregistercase_before");
//       MultiPlatform.getInstance().setAFEvent("registercase_before");
//       this.onLogonBaseNew(PublicDefine.PlatformID_VISITOR,szMachineID,szMachineID,"","","");
//    }

//    onLogonTokenAllOne(token: string, szMachineID: string = ""){
//       // this.onLogonBase(0,szMachineID,"","","",token);
//       this.onLogonBaseNew(0,szMachineID,"","","",token);
//    }

//    onLogonMobile(szMachineID,szMobile,szVerCode){
//       // this.onLogonBase(PublicDefine.PlatformID_PHONE,szMachineID,szMobile,szVerCode,szMobile,"");
//       MultiPlatform.getInstance().setAFEvent("phoneregistecare_before");
//       MultiPlatform.getInstance().setAFEvent("registercase_before");
//       this.onLogonBaseNew(PublicDefine.PlatformID_PHONE,szMachineID,szMobile,szVerCode,szMobile,"");
//    }
//    onLogonBaseNew(cbPlatformID,szMachineID:string,szUserUin:string="",szVerCode,szMobile,FBTOKEN){
//       cc.log("sddd");
//       var data: CMD_Logon_AllOneNew = new CMD_Logon_AllOneNew();
//       data.cbPlatformID = cbPlatformID;
//       data.dwAppID = GlobalUserItem.bigFunAppid;
//       data.szMachineID = szMachineID;
//       data.szUserUin = szUserUin;
//       data.szVerCode = szVerCode;
//       data.szMobile = szMobile;
//       data.szChannel = GlobalUserItem.channelCode;
//       data.szToken = FBTOKEN;
//       data.szClientIP = GlobalUserItem.clientip;
//       // var aa  = "utm_content={source:{data:0087afcc3abba67201fe95e79751ea6316b9f0c12a13d5b23f34084a860dbb5a8a30aa8d6cb21772462bc2b7472fb7e164c5ae3e21b24599f59e796bbe77b030a646e9a0a07b7611f59600f9838faf11964a8ee682cb76515f2feca289d8b3afd6c2675ddccb19900ec4a28b41a858914";
//       // var dkse = decodeURI(aa);
//       // data.szRefer = dkse;
//       var reffer:string = MultiPlatform.getInstance().getReferrer();
//       var reffersub = reffer.substring(0,511);
//       data.szRefer = reffersub;
//       data.szAaID = GlobalUserItem.aaid;
//       data.szVersion = PublicDefine.Version;
//       //data.szPackgeName = GlobalUserItem.androidpackageName;
//       data.szPackgeName = MultiPlatform.getInstance().getGamePackageName();
//       var asource:string = GlobalUserItem.getGYmedia_source();
//       var as:string = asource.substring(0,11);
//       data.szFromShareCode =as;
//       data.szGuiOrignal = GlobalUserItem.getBguiYin();
//       // data.szGuiOrignal = "Non-organic";
//       data.szGuiAppID = MultiPlatform.getInstance().getAFid();
//       data.szSidCode = GlobalUserItem.shareCode();
//       data.szGAFid = MultiPlatform.getInstance().getAppsFlyerUID() || "23";
//       this.m_Socket.SendData(CMD_Define.MDM_MB_LOGON, CMD_Define.SUB_LOGON_ALLINONENEW, data.toByteArray(), data.lDataLenth);

//       cc.log("fjsdjkf",JSON.stringify(data));
//       // GlobalUserItem.listGameInfo = [];
//       // GlobalUserItem.listRoomInfo = [];
//       GlobalUserItem.listPropInfo = [];
//       GlobalUserItem.hallGameRecord = [];

//       //记录登录信息
//       GlobalUserItem.nLogonPlatfrom = cbPlatformID;
//       // LogonInfo.logonAccount = szMobilePhone;
//       // cc.sys.localStorage.setItem("logonAccount", LogonInfo.logonAccount);
//       LogonInfo.logonMachineID = szMachineID;
//       // LogonInfo.checkCode = szCode;
//       SceneManager.getInstance().showWaitLayer(PublicDefine.SHOWWAIT_MAXTIME);
//    }
//    onLogonBase(cbPlatformID,szMachineID:string,szUserUin:string="",szVerCode,szMobile,FBTOKEN){
//       cc.log("sddd");
//       var data: CMD_Logon_AllOne = new CMD_Logon_AllOne();
//       data.cbPlatformID = cbPlatformID;
//       data.dwAppID = GlobalUserItem.bigFunAppid;
//       data.szMachineID = szMachineID;
//       data.szUserUin = szUserUin;
//       data.szVerCode = szVerCode;
//       data.szMobile = szMobile;
//       data.szChannel = GlobalUserItem.channelCode;
//       data.szToken = FBTOKEN;
//       data.szClientIP = GlobalUserItem.clientip;
//       // var aa  = "utm_content={source:{data:0087afcc3abba67201fe95e79751ea6316b9f0c12a13d5b23f34084a860dbb5a8a30aa8d6cb21772462bc2b7472fb7e164c5ae3e21b24599f59e796bbe77b030a646e9a0a07b7611f59600f9838faf11964a8ee682cb76515f2feca289d8b3afd6c2675ddccb19900ec4a28b41a858914";
//       // var dkse = decodeURI(aa);
//       // data.szRefer = dkse;
//       data.szRefer = MultiPlatform.getInstance().getReferrer();
//       data.szAaID = GlobalUserItem.aaid;
//       data.szVersion = PublicDefine.Version;
//       //data.szPackgeName = GlobalUserItem.androidpackageName;
//       data.szPackgeName = MultiPlatform.getInstance().getGamePackageName();
//       data.szFromShareCode ="";
//       data.szGuiOrignal = GlobalUserItem.getBguiYin();
//       // data.szGuiOrignal = "Non-organic";
//       data.szGuiAppID = MultiPlatform.getInstance().getAFid();
//       data.szSidCode = GlobalUserItem.shareCode();
//       this.m_Socket.SendData(CMD_Define.MDM_MB_LOGON, CMD_Define.SUB_LOGON_ALLINONE, data.toByteArray(), data.lDataLenth);

//       cc.log("fjsdjkf",JSON.stringify(data));
//       // GlobalUserItem.listGameInfo = [];
//       // GlobalUserItem.listRoomInfo = [];
//       GlobalUserItem.listPropInfo = [];
//       GlobalUserItem.hallGameRecord = [];

//       //记录登录信息
//       GlobalUserItem.nLogonPlatfrom = cbPlatformID;
//       // LogonInfo.logonAccount = szMobilePhone;
//       // cc.sys.localStorage.setItem("logonAccount", LogonInfo.logonAccount);
//       LogonInfo.logonMachineID = szMachineID;
//       // LogonInfo.checkCode = szCode;
//       SceneManager.getInstance().showWaitLayer(PublicDefine.SHOWWAIT_MAXTIME);
//    }
//    ////////////////////////////////////////////////////////////////////////////////////////////
   
//    //new 手机登录
//    sendPhoneLogon(szMobilePhone: string, szCode: string = "", callBack = null){
//       cc.log("[sendPhoneLogon] szMobilePhone", szMobilePhone);
//       cc.log("[sendPhoneLogon] szCode", szCode);

//       // phoneNumber=8790071998&channelCode=GEMIN1_REVIEW&smsCode=5544&machineID=21114B123E2121Eb71363CD1772125&devType=1&data=null(*)gpsadid(=)null(*)appsflyerUid(=)null&appKey=zhudi

//       let channelCode = MultiPlatform.getInstance().getChannelId();
//       let mcode = MultiPlatform.getInstance().getUUID();
//       let deviceType = MultiPlatform.getInstance().getDeviceType();
//       let afInfo = MultiPlatform.getInstance().getAfInfo();
//       let aKey = MultiPlatform.getInstance().getAppKey_gust();
//       let tArr = []
//       tArr.push("phoneNumber="+ szMobilePhone);
//       tArr.push("channelCode="+ channelCode);
//       tArr.push("smsCode="+ szCode);
//       tArr.push("machineID="+ mcode);
//       tArr.push("devType="+ deviceType);
//       tArr.push("data="+ afInfo);
//       tArr.push("appKey="+ aKey);

//       let param = tArr.join("&")
//       let urlHead = PublicDefine.MAIN_URL_HEAD + PublicDefine.countLogin

//       HttpMgr.getInstance().sendRequest_fastGet(urlHead, param, (err, data)=>{
//          if(callBack){
//             callBack(err, data)
//          }
//       })
//    }

//    //发送登录(手机)
//    onLogonPhone(szMachineID: string, szMobilePhone: string, szCode: string) {
//       cc.log("发送登录");
//       // LogonFrame.getInstance().onLogonPhoneProto(szMachineID, szMobilePhone, szCode);
//       LogonFrame.getInstance().onLogonMobile(szMachineID, szMobilePhone, szCode);
//       return

//       var data: CMD_Logon_PHONE = new CMD_Logon_PHONE();
//       data.cbDeviceType = GlobalUserItem.getDeviceType();
//       data.cbPlatformID = PublicDefine.PlatformID_PHONE;
//       data.szUserUin = szMobilePhone;
//       data.szMachineID = szMachineID;
//       data.szMobilePhone = szMobilePhone;
//       data.cbClientAppID = GlobalUserItem.bigFunAppid;
//       data.cbClientType = cc.sys.platform == cc.sys.WECHAT_GAME ? 2 : 1;
//       data.szCode = szCode;
//       data.szChannel = GlobalUserItem.channelCode;

//       this.m_Socket.SendData(CMD_Define.MDM_MB_LOGON, CMD_Define.SUB_MB_LOGON_PHONE, data.toByteArray(), data.lDataLenth);
//       // GlobalUserItem.listGameInfo = [];
//       // GlobalUserItem.listRoomInfo = [];
//       GlobalUserItem.listPropInfo = [];
//       GlobalUserItem.hallGameRecord = [];

//       //记录登录信息
//       GlobalUserItem.nLogonPlatfrom = PublicDefine.PlatformID_PHONE;
//       LogonInfo.logonAccount = szMobilePhone;
//       cc.sys.localStorage.setItem("logonAccount", LogonInfo.logonAccount);
//       LogonInfo.logonMachineID = szMachineID;
//       LogonInfo.checkCode = szCode;
//       SceneManager.getInstance().showWaitLayer(PublicDefine.SHOWWAIT_MAXTIME);
//    }
//    //获取分层开关
//    onGetShowConfig(szChannel) {
//       // cc.log("绑定分享码");
//       // var _data: CMD_QueryShowConfig = new CMD_QueryShowConfig();
//       // _data.szUserID = GlobalUserItem.dwUserID;
//       // _data.szChannel = szChannel;
//       // cc.log("_data.szUserID", _data.szUserID)
//       // cc.log("_data.szUserID", _data.szChannel)

//       // BaseFrame.getInstance().SendData(CMD_Define.MDM_LOGIC_SERVER, CMD_Define.SUB_GET_SHOWCONFIG, _data.toByteArray(), _data.toByteArray().getLength());
//    }
//    //发送登录(游客)
//    onLogonVistor(szMachineID: string, szMobilePhone: string) {
//       cc.log("发送登录");

//       // this.onLogonVisitorProto(szMachineID)
//       this.onLogonVisitorAllOne(szMachineID);
//       return 


//       var data: CMD_LogonVisitor = new CMD_LogonVisitor();
//       data.wModuleID = PublicDefine.INVALID_WORD;
//       data.dwPlazaVersion = ExternalFun.VersionValue(6, 7, 0, 1);
//       data.cbDeviceType = GlobalUserItem.getDeviceType();
//       data.cbPlatformID = PublicDefine.PlatformID_VISITOR;
//       data.cbClientAppID = GlobalUserItem.bigFunAppid;
//       data.szMachineID = szMachineID;
//       data.cbClientType = cc.sys.platform == cc.sys.WECHAT_GAME ? 2 : 1;
//       data.szChannel = GlobalUserItem.channelCode;
//       data.szUserUin = szMachineID;

//       this.m_Socket.SendData(CMD_Define.MDM_MB_LOGON, CMD_Define.SUB_MB_LOGON_VISITOR, data.toByteArray(), data.lDataLenth);
//       GlobalUserItem.listPropInfo = [];
//       GlobalUserItem.hallGameRecord = [];
//       GlobalUserItem.nLogonPlatfrom = PublicDefine.PlatformID_VISITOR;
//       LogonInfo.logonAccount = data.szUserUin;
//       // cc.sys.localStorage.setItem("logonType",LogonInfo.logonType);
//       cc.sys.localStorage.setItem("logonAccount", LogonInfo.logonAccount);
//       LogonInfo.logonMachineID = szMachineID;

//       // //记录登录信息

//       // var wechatInfo = Object.create(null);
//       // wechatInfo.sex = 1;
//       // wechatInfo.unionid = "157978145898085";
//       // wechatInfo.nickname = "Yi Lin";
//       // wechatInfo.headimgurl = "https://platform-lookaside.fbsbx.com/platform/profilepic/?asid=157978145898085&height=50&width=50&ext=1603276731&hash=AeR7oKomL-ZhiqXJ";
//       // cc.sys.localStorage.setItem("faceBookInfo",JSON.stringify(wechatInfo));
//       // GlobalUserItem.faceBookInfo = wechatInfo;
//       // this.onThirdPartyLogin(PublicDefine.PlatformID_FB);

//       // var wechatInfo = Object.create(null);
//       // wechatInfo.sex = 1;
//       // wechatInfo.unionid = "108683885407105297288";
//       // wechatInfo.nickname = "highdown83@gmail.com";
//       // wechatInfo.headimgurl = "";
//       // wechatInfo.token = ""
//       // if (!wechatInfo) return;
//       // cc.sys.localStorage.setItem("faceBookInfo",JSON.stringify(wechatInfo));
//       // GlobalUserItem.faceBookInfo = wechatInfo;
//       // this.onThirdPartyLogin(PublicDefine.PlatformID_GG);

//       SceneManager.getInstance().showWaitLayer(PublicDefine.SHOWWAIT_MAXTIME);

//    }

//    //发送登录(账号)
//    onLogonAccount(szMachineID: string, szAccount: string, szLogonPass: string) {
//       cc.log("发送登录");
//       var data: CMD_LogonAccounts = new CMD_LogonAccounts();

//       //cc.sys.localStorage.setItem('rememberPass', 1);
//       var token = cc.sys.localStorage.getItem('szGameToken');
//       if (token) {
//          //data.cbDeviceType = 17;
//          data.cbDeviceType = PublicDefine.DeviceType_TOKEN;
//          data.szMachineID = szMachineID;
//          data.szAccount = szAccount;
//          data.szLogonPass = new md5().hex_md5(szLogonPass);
//          data.cbClientType = 3;
//          data.szDeviceToken = token;
//       } else {
//          //data.cbDeviceType = 17;
//          data.cbDeviceType = PublicDefine.DeviceType_ACCOUNT;
//          data.szMachineID = szMachineID;
//          data.szAccount = szAccount;
//          data.szLogonPass = new md5().hex_md5(szLogonPass);
//          data.cbClientType = cc.sys.platform == cc.sys.WECHAT_GAME ? 2 : 1;
//          data.szDeviceToken = "";
//          //data.szChannel = GlobalUserItem.channelCode;
//       }

//       this.m_Socket.SendData(CMD_Define.MDM_MB_LOGON, CMD_Define.SUB_MB_LOGON_ACCOUNTS, data.toByteArray(), data.lDataLenth);
//       // GlobalUserItem.listGameInfo = [];
//       // GlobalUserItem.listRoomInfo = [];
//       GlobalUserItem.listPropInfo = [];
//       GlobalUserItem.hallGameRecord = [];

//       //记录登录信息
//       GlobalUserItem.nLogonPlatfrom = PublicDefine.LOGON_PLATFROM_PHONE;
//       LogonInfo.logonType = PublicDefine.LOGON_PLATFROM_PHONE;
//       LogonInfo.logonAccount = szAccount;
//       LogonInfo.logonPass = szLogonPass;
//       cc.sys.localStorage.setItem("logonType", LogonInfo.logonType);
//       cc.sys.localStorage.setItem("logonAccount", LogonInfo.logonAccount);
//       LogonInfo.logonMachineID = szMachineID;
//    }

//    // onTokenLogon(token:string,szMachineID: string=""){
//    //    var data: CMD_LogonToken = new CMD_LogonToken();
//    //    //data.cbDeviceType = 17;
//    //    data.cbDeviceType = 2;
//    //    data.szMachineID = szMachineID;
//    //    data.cbClientAppID = GlobalUserItem.bigFunAppid;
//    //    data.cbClientType = cc.sys.platform == cc.sys.WECHAT_GAME ? 2 : 1;//;
//    //    data.szDeviceToken = token;
//    //    this.m_Socket.SendData(CMD_Define.MDM_MB_LOGON, CMD_Define.SUB_LOGON_TOKEN, data.toByteArray(), data.lDataLenth);
//    //    if(GlobalUserItem.SCENE_TAG == PublicDefine.SCENE_TAG_GAME){
//    //       SceneManager.getInstance().showWaitLayer(PublicDefine.SHOWWAIT_MAXTIME,0);
//    //    }else{
//    //       SceneManager.getInstance().showWaitLayer(PublicDefine.SHOWWAIT_MAXTIME,1);
//    //    }

//    // }
//    onTokenLogon2(token: string, szMachineID: string = "") {
//       // var data: CMD_LogonToken2 = new CMD_LogonToken2();
//       // //data.cbDeviceType = 17;
//       // data.cbDeviceType = 2;
//       // data.szMachineID = szMachineID;
//       // data.cbClientAppID = GlobalUserItem.bigFunAppid;
//       // data.cbClientType = cc.sys.platform == cc.sys.WECHAT_GAME ? 2 : 1;//;
//       // data.szDeviceToken = token;
//       // data.szChannel = GlobalUserItem.channelCode;
//       // this.onLogonTokenProto(token,szMachineID)
      
//       this.onLogonTokenAllOne(token,szMachineID);
//       // this.m_Socket.SendData(CMD_Define.MDM_MB_LOGON, CMD_Define.SUB_LOGON_TOKEN_WITHCHANNEL, data.toByteArray(), data.lDataLenth);
//       // if (GlobalUserItem.SCENE_TAG == PublicDefine.SCENE_TAG_GAME) {
//       //    SceneManager.getInstance().showWaitLayer(PublicDefine.SHOWWAIT_MAXTIME, 0);
//       // } else {
//       //    SceneManager.getInstance().showWaitLayer(PublicDefine.SHOWWAIT_MAXTIME, 1);
//       // }
//    }

//    onThirdPartyLogin(PlatformID) {
//       this.onFaceBookLogin(PlatformID);
//    }

//    //发送FB登录
//    onFaceBookLogin(PlatformID) {
//       //var wechatInfo: Object = GlobalUserItem.wechatInfo;
//       cc.log("发送微信登录0");
//       var wechatInfo: Object = GlobalUserItem.faceBookInfo;
//       cc.sys.localStorage.setItem("faceBookInfo", JSON.stringify(GlobalUserItem.faceBookInfo));
//       if (!wechatInfo) return;
//       cc.log("发送微信登录");
//       var version = ExternalFun.bit([6, 7, 0, 1]);
//       var data: CMD_LogonOtherPlatform = new CMD_LogonOtherPlatform();
//       ["openid", "unionid", "nickname", "sex", "headimgurl"]
//       data.wModuleID = 0xFFFF;
//       data.dwPlazaVersion = version;
//       //data.cbDeviceType = 49;
//       data.cbDeviceType = GlobalUserItem.getDeviceType();
//       data.cbGender = wechatInfo["sex"];//
//       //data.cbPlatformID = 5;//
//       data.cbPlatformID = PlatformID;

//       data.szUserUin = wechatInfo["unionid"];//
//       data.szNickName = wechatInfo["nickname"];//
//       data.szCompellation = "";//
//       var szMachineID = MultiPlatform.getInstance().getUUID();
//       data.szMachineID = szMachineID;
//       data.szMobilePhone = "";
//       data.szDeviceToken = "";
//       data.strFaceUrl = wechatInfo["headimgurl"];
//       GlobalUserItem.bThirdPartyLogin = true;
//       data.cbClientType = cc.sys.platform == cc.sys.WECHAT_GAME ? 2 : 1;//
//       data.szChannel = GlobalUserItem.channelCode;
//       data.cbClientAppID = GlobalUserItem.bigFunAppid;
//       // GlobalUserItem.szFaceUrl = wechatInfo["headimgurl"];
//       cc.log("发送微信登录2");
//       cc.log(JSON.stringify(data));

//       this.onLogonFBProto(PlatformID)
//       // this.m_Socket.SendData(CMD_Define.MDM_MB_LOGON, CMD_Define.SUB_MB_LOGON_OTHERPLATFORM, data.toByteArray(), data.lDataLenth);
//       GlobalUserItem.nLogonPlatfrom = PlatformID;
//       // LogonInfo.logonType = PlatformID;

//       LogonInfo.logonAccount = data.szUserUin;
//       // cc.sys.localStorage.setItem("logonType",LogonInfo.logonType);
//       cc.sys.localStorage.setItem("logonAccount", LogonInfo.logonAccount);
//       cc.sys.localStorage.setItem("szMachineID", szMachineID);
//       cc.log("发送微信登录3");

//       // GlobalUserItem.listGameInfo = [];
//       // GlobalUserItem.listRoomInfo = [];
//       GlobalUserItem.listPropInfo = [];
//       GlobalUserItem.hallGameRecord = [];
//       SceneManager.getInstance().showWaitLayer(PublicDefine.SHOWWAIT_MAXTIME);
//    }

//    //发送注册
//    onRegisterAccount(pass: string, machineID: string, mobilePhone: string, checkCode: string, spreaderGameID: number) {
//       cc.log("发送注册");
//       var data: CMD_RegisterAccount = new CMD_RegisterAccount();
//       data.cbDeviceType = 84;

//       data.szLogonPass = new md5().hex_md5(pass);
//       data.dwSpreaderGameID = spreaderGameID;
//       data.szMachineID = machineID;
//       data.szMobilePhone = mobilePhone;
//       data.szCheckCode = checkCode;
//       data.cbClientType = cc.sys.platform == cc.sys.WECHAT_GAME ? 2 : 1;

//       this.m_Socket.SendData(CMD_Define.MDM_MB_LOGON, CMD_Define.SUB_MB_REGISTER_ACCOUNT, data.toByteArray(), data.lDataLenth);
//       // GlobalUserItem.listGameInfo = [];
//       // GlobalUserItem.listRoomInfo = [];
//       GlobalUserItem.listPropInfo = [];
//       GlobalUserItem.hallGameRecord = [];

//       //记录登录信息
//       GlobalUserItem.nLogonPlatfrom = PublicDefine.LOGON_PLATFROM_PHONE;
//       LogonInfo.logonType = PublicDefine.LOGON_PLATFROM_PHONE;
//       LogonInfo.logonAccount = mobilePhone;
//       cc.sys.localStorage.setItem("logonType", LogonInfo.logonType);
//       cc.sys.localStorage.setItem("logonAccount", LogonInfo.logonAccount);
//       LogonInfo.logonPass = pass;
//       LogonInfo.logonMachineID = machineID;
//    }

//    //发送找回密码（重置密码）
//    onSendModifyPassWord(pass: string, machineID: string, mobilePhone: string, checkCode: string) {
//       cc.log("发送找回密码（重置密码）");
//       var data: CMD_ModifyPassword = new CMD_ModifyPassword();
//       data.szCheckCode = checkCode;
//       data.szMachineID = machineID;
//       data.szMobilePhone = mobilePhone;
//       data.szPassWord = new md5().hex_md5(pass);
//       data.cbClientType = cc.sys.platform == cc.sys.WECHAT_GAME ? 2 : 1;

//       this.m_Socket.SendData(CMD_Define.MDM_MB_LOGON, CMD_Define.SUB_MODIFY_PASSWORD, data.toByteArray(), data.lDataLenth);

//       // GlobalUserItem.listGameInfo = [];
//       // GlobalUserItem.listRoomInfo = [];
//       GlobalUserItem.listPropInfo = [];
//       GlobalUserItem.hallGameRecord = [];

//       //记录登录信息
//       GlobalUserItem.nLogonPlatfrom = PublicDefine.LOGON_PLATFROM_PHONE;
//       LogonInfo.logonType = PublicDefine.LOGON_PLATFROM_PHONE;
//       LogonInfo.logonAccount = mobilePhone;
//       cc.sys.localStorage.setItem("logonType", LogonInfo.logonType);
//       cc.sys.localStorage.setItem("logonAccount", LogonInfo.logonAccount);
//       LogonInfo.logonPass = pass;
//       LogonInfo.logonMachineID = machineID;
//    }

//    //发送绑定手机账号
//    onSendBlindPhoneAccount(pass: string, machineID: string, mobilePhone: string, checkCode: string, spreaderGameID: number) {
//       cc.log("发送绑定手机账号,升级");
//       var data: CMD_UpdateAccountPH = new CMD_UpdateAccountPH();
//       data.szPassWord = new md5().hex_md5(pass);
//       data.dwSpreaderGameID = spreaderGameID;
//       data.szMachineID = machineID;
//       data.szMobilePhone = mobilePhone;
//       data.szCheckCode = checkCode;

//       this.m_Socket.SendData(CMD_Define.MDM_MB_LOGON, CMD_Define.SUB_UPDATE_ACCOUNT_PH, data.toByteArray(), data.lDataLenth);

//       // GlobalUserItem.listGameInfo = [];
//       // GlobalUserItem.listRoomInfo = [];
//       GlobalUserItem.listPropInfo = [];
//       GlobalUserItem.hallGameRecord = [];

//       //记录登录信息
//       GlobalUserItem.nLogonPlatfrom = PublicDefine.LOGON_PLATFROM_PHONE;
//       LogonInfo.logonType = PublicDefine.LOGON_PLATFROM_PHONE;
//       LogonInfo.logonAccount = mobilePhone;
//       cc.sys.localStorage.setItem("logonType", LogonInfo.logonType);
//       cc.sys.localStorage.setItem("logonAccount", LogonInfo.logonAccount);
//       LogonInfo.logonPass = pass;
//       LogonInfo.logonMachineID = machineID;
//       LogonInfo.checkCode = checkCode;
//    }


//    //发送升级为微信账号
//    onSendBlindWXAccount() {
//       var wechatInfo: Object = GlobalUserItem.wechatInfo;
//       if (!wechatInfo) return;

//       cc.log("发送绑定手机账号,升级");
//       var data: CMD_UpdateAccountWX = new CMD_UpdateAccountWX();
//       data.cbPlatformID = 5;
//       data.szUserUin = wechatInfo["unionid"];
//       data.szMachineID = MultiPlatform.getInstance().getUUID();
//       data.szMobilePhone = "18651352111";
//       data.strFaceUrl = wechatInfo["headimgurl"];
//       data.szNickName = wechatInfo["nickname"];

//       GlobalUserItem.bThirdPartyLogin = true;

//       this.m_Socket.SendData(CMD_Define.MDM_MB_LOGON, CMD_Define.SUB_UPDATE_ACCOUNT_WX, data.toByteArray(), data.lDataLenth);

//       // GlobalUserItem.listGameInfo = [];
//       // GlobalUserItem.listRoomInfo = [];
//       GlobalUserItem.listPropInfo = [];
//       GlobalUserItem.hallGameRecord = [];

//       //记录登录信息
//       GlobalUserItem.nLogonPlatfrom = PublicDefine.LOGON_PLATFROM_WX;
//       LogonInfo.logonType = PublicDefine.LOGON_PLATFROM_WX;
//       LogonInfo.logonAccount = wechatInfo["unionid"];
//       cc.sys.localStorage.setItem("logonType", LogonInfo.logonType);
//       cc.sys.localStorage.setItem("logonAccount", LogonInfo.logonAccount);
//       LogonInfo.logonFaceUrl = wechatInfo["headimgurl"];
//       LogonInfo.logonNick = wechatInfo["nickname"];
//       LogonInfo.sex = wechatInfo["sex"];

//       LogonInfo.logonMachineID = MultiPlatform.getInstance().getUUID();
//    }

//    //存储账号
//    saveAccount() {
//       var num: number = Number(cc.sys.localStorage.getItem('AccountNum'));

//       var tab = [];
//       if (num > 0) {
//          var isSaved = false;
//          for (var i = 0; i < num; i++) {
//             var info = cc.sys.localStorage.getItem('Account' + (i + 1));
//             if (info) {
//                var data = JSON.parse(info);
//                if (LogonInfo.logonType == data.logonType && LogonInfo.logonAccount == data.logonAccount) {
//                   //更新信息
//                   var logonInfo = {
//                      logonType: LogonInfo.logonType, logonAccount: LogonInfo.logonAccount, logonPass: LogonInfo.logonPass,
//                      logonMachineID: LogonInfo.logonMachineID, logonNick: LogonInfo.logonNick, logonGold: LogonInfo.logonGold,
//                      logonFaceID: LogonInfo.logonFaceID, logonFaceUrl: LogonInfo.logonFaceUrl,
//                   };
//                   var dataText = JSON.stringify(logonInfo);
//                   tab.push(dataText);
//                   cc.sys.localStorage.setItem('Account' + (i + 1), dataText);

//                   isSaved = true;
//                   return;
//                }
//             }
//          }
//          //如果没找到相同的
//          if (!isSaved) {
//             var logonInfo = {
//                logonType: LogonInfo.logonType, logonAccount: LogonInfo.logonAccount, logonPass: LogonInfo.logonPass,
//                logonMachineID: LogonInfo.logonMachineID, logonNick: LogonInfo.logonNick, logonGold: LogonInfo.logonGold,
//                logonFaceID: LogonInfo.logonFaceID, logonFaceUrl: LogonInfo.logonFaceUrl,
//             };

//             var dataText = JSON.stringify(logonInfo);
//             tab.push(dataText);
//             num += 1;
//             cc.sys.localStorage.setItem('Account' + num, dataText);
//             cc.sys.localStorage.setItem('AccountNum', num);
//          }
//       }
//       else {
//          num = 1
//          //如果没找到相同的
//          var logonInfo = {
//             logonType: LogonInfo.logonType, logonAccount: LogonInfo.logonAccount, logonPass: LogonInfo.logonPass,
//             logonMachineID: LogonInfo.logonMachineID, logonNick: LogonInfo.logonNick, logonGold: LogonInfo.logonGold,
//             logonFaceID: LogonInfo.logonFaceID, logonFaceUrl: LogonInfo.logonFaceUrl,
//          };

//          var dataText = JSON.stringify(logonInfo);
//          cc.sys.localStorage.setItem('Account' + num, dataText);
//          cc.sys.localStorage.setItem('AccountNum', num);
//       }
//    }
//    public getUint8ArrayByMyByte(mybyte:MyByteArray,offset=0):Uint8Array{
//       var arrbuf:ArrayBuffer = mybyte.getArrayBuffer();
//       var uni2:ArrayBuffer = arrbuf.slice(offset,arrbuf.byteLength);
//       var ubuf = new Uint8Array(uni2);
//       return ubuf;
//   }

//    //消息分发
//    public onMessageEvent(event) {

//       if(CMD_Define.MDM_CS_HARET == event.MainCmdID){
//          cc.log("fpong");
//          HeartManager.getInstance().bHeartBack = 1;
//          HeartManager.getInstance().clearNum();
//       }
//       if (CMD_Define.MDM_MB_LOGON == event.MainCmdID) //登录消息
//       {
//          if (CMD_Define.SUB_MB_LOGON_SUCCESS == event.SubCmdID) {
//             var pDataBuf: CMD_LogonSucess = new CMD_LogonSucess();
//             var pData = pDataBuf.read(event.Data);
//             cc.log("SUB_MB_LOGON_SUCCESS", pData);
//             GlobalUserItem.wFaceID = pData.wFaceID > 20 ? 20 : pData.wFaceID;
//             GlobalUserItem.cbGender = pData.cbGender;
//             // GlobalUserItem.dwCustomID = pData.dwCustomID;
//             GlobalUserItem.dwUserID = pData.dwUserID;
//             GlobalUserItem.dwGameID = pData.dwGameID;
//             // GlobalUserItem.szAccounts = pData.szAccounts;
//             GlobalUserItem.szNickName = pData.szNickName;
//             // GlobalUserItem.szSign = pData.szSign;
//             GlobalUserItem.szGameToken = pData.szDeviceToken;

//             // GlobalUserItem.lDiamond = pData.lDiamond;
//             // GlobalUserItem.cbInsureEnabled = pData.cbInsureEnabled;
//             // GlobalUserItem.cbIsAgent = pData.cbIsAgent;
//             // GlobalUserItem.cbMoorMachine = pData.cbMoorMachine;
//             LogonInfo.logonType = pData.cbPlatformType;
//             cc.sys.localStorage.setItem("logonType", LogonInfo.logonType);
//             if (LogonInfo.logonType != PublicDefine.PlatformID_VISITOR) {
//                MultiPlatform.getInstance().TDSetID(GlobalUserItem.dwGameID);
//             }

//             // GlobalUserItem.TDOnEvent("login_sucess", "payType", LogonInfo.logonType.toString());
//             if (LogonInfo.logonType == PublicDefine.PlatformID_PHONE) {
//                GlobalUserItem.TDOnEvent("login_mobile_sucess","",GlobalUserItem.dwGameID.toString());
//             } else if (LogonInfo.logonType == PublicDefine.PlatformID_FB) {
//                GlobalUserItem.TDOnEvent("login_fb_sucess","",GlobalUserItem.dwGameID.toString());
//             }

//             // GlobalUserItem.dwSpreaderID = pData.dwSpreaderID;
//             GlobalUserItem.dwLockServerID = pData.dwLockServerID;
//             GlobalUserItem.dwKindID = pData.dwKindID;
//             // GlobalUserItem.nAwardsTickets = pData.nAwardsTickets;
//             GlobalUserItem.cbNewAccount = pData.cbNewAccount;
//             // GlobalUserItem.szIpAdress = pData.szIpAdress;
//             // GlobalUserItem.szMobile = pData.szSign;

//             cc.log("token:", GlobalUserItem.szGameToken);
//             //big登录成功之后在保存吧
//             cc.sys.localStorage.setItem('szGameToken', GlobalUserItem.szGameToken);
//             if ("" != GlobalUserItem.szFaceUrl) {
//                GlobalUserItem.wFaceID = 0;
//             }

            
            

//             GlobalUserItem.nCurrentKindID = GlobalUserItem.dwKindID;
//             GlobalUserItem.nCurrentServerID = GlobalUserItem.dwLockServerID;
//             //GlobalUserItem.nCurrentServerID = 1;
//             LogonInfo.logonFaceID = GlobalUserItem.wFaceID;
//             LogonInfo.logonFaceUrl = GlobalUserItem.szFaceUrl;
//             LogonInfo.logonNick = GlobalUserItem.szNickName;
//             LogonInfo.sex = GlobalUserItem.cbGender;

//             var loginInfoS = Object.create(null);
//             loginInfoS.aaid = GlobalUserItem.aaid;
//             loginInfoS.idfa = ""
//             loginInfoS.ip = GlobalUserItem.clientip;
//             loginInfoS.androidId = GlobalUserItem.androidId;

//             MultiPlatform.getInstance().TDOnEvent("loginInfo", MultiPlatform.getInstance().getReferrer(), loginInfoS);

//             // LogonInfo.logonType = cc.sys.localStorage.getItem("logonType");
//             LogonInfo.logonAccount = cc.sys.localStorage.getItem("logonAccount");

//             this.saveAccount();
//             GlobalUserItem.isGetAuth = false;

           
//             cc.log("startgetCWSData ");
//             if(GlobalUserItem.cbNewAccount){
//                if (LogonInfo.logonType == PublicDefine.PlatformID_PHONE) {
//                   // MultiPlatform.getInstance().TDsetProfileType(1)
//                   MultiPlatform.getInstance().setAFEvent("phoneregistecare");
//                   MultiPlatform.getInstance().setAFEvent("registercase");
//                } else if (LogonInfo.logonType == PublicDefine.PlatformID_VISITOR) {
//                   // MultiPlatform.getInstance().TDsetProfileType(3)
//                   MultiPlatform.getInstance().setAFEvent("guestregistercase");
//                   MultiPlatform.getInstance().setAFEvent("registercase");
//                }
//                cc.sys.localStorage.setItem("newAccount_"+GlobalUserItem.dwGameID,1);
//             }
//             // if (LogonInfo.logonType == PublicDefine.PlatformID_PHONE) {
//             //    UMEventMgr.getInstance().addGYEvent(KoEventConf.EVENT_ALLACCOUNT_LOGON);
//             //    MultiPlatform.getInstance().TDsetProfileType(1)
//             // } else if (LogonInfo.logonType == PublicDefine.PlatformID_VISITOR) {
//             //    // MultiPlatform.getInstance().TDsetProfileType(3)
//             // } else if (LogonInfo.logonType == PublicDefine.PlatformID_FB) {
//             //    MultiPlatform.getInstance().TDsetProfileType(2)
//             //    UMEventMgr.getInstance().addGYEvent(KoEventConf.EVENT_ALLACCOUNT_LOGON);
//             // } else if (LogonInfo.logonType == PublicDefine.PlatformID_GG) {
//             //    MultiPlatform.getInstance().TDsetProfileType(4)
//             //    MultiPlatform.getUMEvent().addGYEvent(KoEventConf.EVENT_ALLACCOUNT_LOGON);
//             // }

//             var json = pData.szJsonConfig;
//             var pdata = JSON.parse(json);
//             cc.log("onMessageEvent：LogonFrame",pdata);
//             GlobalUserItem.szJsonConfig = pdata;
//             GlobalUserItem.openwithdrawal = pdata.openwithdrawal;
//             GlobalUserItem.openaddcash = pdata.openwithdrawal;
//             GlobalUserItem.bGGcheck = pdata.bAandB == 1?0:1;
//             GlobalUserItem.bOpenShare = pdata.bOpenShare;
//             GlobalUserItem.setUserDataJson(pData.szUserDataJson);
//             // try {
//             //    var jsuserdatainfo = JSON.parse(pData.szUserDataJson);
//             //    GlobalUserItem.szUserDataJson = jsuserdatainfo;
//             //    var usocre = jsuserdatainfo.UserScore;
//             //    var lUserInsure = jsuserdatainfo.UserInsure;
//             //    GlobalUserItem.lUserScore = usocre + lUserInsure;
//             //    LogonInfo.logonGold = GlobalUserItem.lUserScore;
//             //    // GlobalUserItem.szFaceUrl = jsuserdatainfo.szFaceUrl;

//             // } catch (error) {
               
//             // }
//             GlobalUserItem.szFaceUrl = "";

//             var onpauserver = cc.sys.localStorage.getItem("onPaySever");
//             if(onpauserver){
//                HttpMgr.getInstance().postOdToSV(onpauserver);
//             }

//          }
//          // else if(CMD_Define.SUB_MB_LOGON_SUCCESS_PROTO == event.SubCmdID){
//          //       var offset = event.Data.offset;
//          //       var m8:MyByteArray = event.Data;
//          //       var ubuf = this.getUint8ArrayByMyByte(m8,offset);
//          //       let res:JZGame.LogonResult = JZGame.LogonResult.decode(ubuf);
//          //       var json = JSON.stringify(res)
//          //       cc.log("fdwdsfds",json);
//          //       let ads = res.clientUser;
//          //       GlobalUserItem.clientUser = res.clientUser;
//          //       // GlobalUserItem.wFaceID = ads.FaceID > 20 ? 20 : ads.FaceID;
//          //       GlobalUserItem.wFaceID = ads.FaceID||0;
//          //       GlobalUserItem.cbGender = ads.Gender || 0;
//          //       // GlobalUserItem.dwCustomID = ads.dwCustomID;
//          //       GlobalUserItem.dwUserID = ads.UserID;
//          //       GlobalUserItem.dwGameID = ads.GameID;
//          //       // GlobalUserItem.szAccounts = ads.szAccounts;
//          //       GlobalUserItem.szNickName = ads.NickName;
//          //       // GlobalUserItem.szSign = ads.szSign;
//          //       GlobalUserItem.szGameToken = ads.DeviceToken;

//          //       // GlobalUserItem.lUserScore = pData.lUserScore;
//          //       // GlobalUserItem.lUserInsure = pData.lUserInsure;
//          //       var usocrsde = parseInt(ads.UserScore.toString())/10000;
//          //       var lUserInsdsure = parseInt(ads.UserInsure.toString())/10000;
//          //       GlobalUserItem.lUserScore = usocrsde + lUserInsdsure;

//          //       // GlobalUserItem.lDiamond = ads.lDiamond;
//          //       // GlobalUserItem.cbInsureEnabled = ads.cbInsureEnabled;
//          //       // GlobalUserItem.cbIsAgent = ads.cbIsAgent;
//          //       // GlobalUserItem.cbMoorMachine = pData.cbMoorMachine;
//          //       LogonInfo.logonType = ads.logonType;
//          //       cc.sys.localStorage.setItem("logonType", LogonInfo.logonType);
//          //       if (LogonInfo.logonType != PublicDefine.PlatformID_VISITOR) {
//          //          MultiPlatform.getInstance().TDSetID(GlobalUserItem.dwGameID);
//          //       }

//          //       // GlobalUserItem.TDOnEvent("login_sucess", "payType", LogonInfo.logonType.toString());
//          //       if (LogonInfo.logonType == PublicDefine.PlatformID_PHONE) {
//          //          GlobalUserItem.TDOnEvent("login_mobile_sucess","",GlobalUserItem.dwGameID.toString());
//          //       } else if (LogonInfo.logonType == PublicDefine.PlatformID_FB) {
//          //          GlobalUserItem.TDOnEvent("login_fb_sucess","",GlobalUserItem.dwGameID.toString());
//          //       }

//          //       // GlobalUserItem.dwSpreaderID = ads.dwSpreaderID;
//          //       GlobalUserItem.dwLockServerID = ads.LockServerID || 0;
//          //       GlobalUserItem.dwKindID = ads.KindID || 0;
//          //       // GlobalUserItem.nAwardsTickets = ads.nAwardsTickets;
//          //       GlobalUserItem.cbNewAccount = ads.NewAccount;
//          //       GlobalUserItem.szFaceUrl = ads.FaceUrl;
//          //       // GlobalUserItem.szIpAdress = ads.szIpAdress;
//          //       GlobalUserItem.szMobile = ads.MobilePhone || "";

//          //       cc.log("token:", GlobalUserItem.szGameToken);
//          //       //big登录成功之后在保存吧
//          //       cc.sys.localStorage.setItem('szGameToken', GlobalUserItem.szGameToken);
//          //       if ("" != GlobalUserItem.szFaceUrl) {
//          //          GlobalUserItem.wFaceID = 0;
//          //       }

//          //       GlobalUserItem.nCurrentKindID = GlobalUserItem.dwKindID;
//          //       GlobalUserItem.nCurrentServerID = GlobalUserItem.dwLockServerID;
//          //       //GlobalUserItem.nCurrentServerID = 1;
//          //       LogonInfo.logonGold = GlobalUserItem.lUserScore;
//          //       LogonInfo.logonFaceID = GlobalUserItem.wFaceID;
//          //       LogonInfo.logonFaceUrl = GlobalUserItem.szFaceUrl;
//          //       LogonInfo.logonNick = GlobalUserItem.szNickName;
//          //       LogonInfo.sex = GlobalUserItem.cbGender;

//          //       var loginInfoS = Object.create(null);
//          //       loginInfoS.aaid = GlobalUserItem.aaid;
//          //       loginInfoS.idfa = ""
//          //       loginInfoS.ip = GlobalUserItem.clientip;
//          //       loginInfoS.androidId = GlobalUserItem.androidId;

//          //       MultiPlatform.getInstance().TDOnEvent("loginInfo", MultiPlatform.getInstance().getReferrer(), loginInfoS);



//          //       // LogonInfo.logonType = cc.sys.localStorage.getItem("logonType");
//          //       LogonInfo.logonAccount = cc.sys.localStorage.getItem("logonAccount");

//          //       this.saveAccount();
//          //       GlobalUserItem.isGetAuth = false;

            
//          //       cc.log("startgetCWSData ")
//          //       if (LogonInfo.logonType == PublicDefine.PlatformID_PHONE) {
//          //          UMEventMgr.getInstance().addGYEvent(KoEventConf.EVENT_ALLACCOUNT_LOGON);
                  
//          //          MultiPlatform.getInstance().TDsetProfileType(1)


//          //       } else if (LogonInfo.logonType == PublicDefine.PlatformID_VISITOR) {
//          //          // MultiPlatform.getInstance().TDsetProfileType(3)
//          //       } else if (LogonInfo.logonType == PublicDefine.PlatformID_FB) {
//          //          MultiPlatform.getInstance().TDsetProfileType(2)
//          //          UMEventMgr.getInstance().addGYEvent(KoEventConf.EVENT_ALLACCOUNT_LOGON);
//          //       } else if (LogonInfo.logonType == PublicDefine.PlatformID_GG) {
//          //          MultiPlatform.getInstance().TDsetProfileType(4)
//          //          MultiPlatform.getUMEvent().addGYEvent(KoEventConf.EVENT_ALLACCOUNT_LOGON);
//          //       }
               
//          // }
//          else if (CMD_Define.SUB_MB_LOGON_FAILURE == event.SubCmdID) {
//             var pDataLogonFailure: CMD_LogonFailure = new CMD_LogonFailure();
//             var pFailureInfo = pDataLogonFailure.read(event.Data);
//             cc.log("failure:", pFailureInfo.szDescribeString);
//             if(pFailureInfo.lResultCode == 100){

//             }else{
//                ExternalFun.getToastLayer().showToast(2, pFailureInfo.szDescribeString);
//                GlobalUserItem.isGetAuth = false;
//                ExternalFun.getEventCenter().emit("CAN_LOGON");
//             }
//             SceneManager.getInstance().hideWaitLayer();
//             LoadingLayer.getInstance().onComplete();

//             // if (pFailureInfo.lResultCode == -1) {
//             //    HttpMgr.getInstance().warning_report_post(GlobalUserItem.channelVersionCode, pFailureInfo.lResultCode, pFailureInfo.szDescribeString);
//             // }
//          }
//          else if (CMD_Define.SUB_UPDATE_SUCCESS == event.SubCmdID) {
//             var pUpSuc: CMD_UpdateSuccess = new CMD_UpdateSuccess();
//             var pInfoSuc = pUpSuc.read(event.Data);

//             //刷新用户信息
//             GlobalUserItem.szAccounts = pInfoSuc.szAccounts;
//             GlobalUserItem.szNickName = pInfoSuc.szNickName;
//             GlobalUserItem.lDiamond = pInfoSuc.lDiamond;
//             GlobalUserItem.lUserInsure = pInfoSuc.lUserInsure;
//             GlobalUserItem.lUserScore = pInfoSuc.lUserScore;
//             GlobalUserItem.nAwardsTickets = pInfoSuc.nAwardsTickets;

//             GlobalUserItem.szFaceUrl = LogonInfo.logonFaceUrl;

//             GlobalUserItem.isBlindWx = false;
//             GlobalUserItem.isGetAuth = false;

//             //通知更新
//             ExternalFun.getEventCenter().emit("MSG_UPDATE_ACCOUNT");
//          }
//          else if (CMD_Define.SUB_UPDATE_FAILURE == event.SubCmdID) {
//             var pUpFail: CMD_UpdateFailure = new CMD_UpdateFailure();
//             var pFailInfo = pUpFail.read(event.Data);

//             GlobalUserItem.isBlindWx = false;
//             GlobalUserItem.isGetAuth = false;

//             //升级失败肯定是游客账号
//             GlobalUserItem.nLogonPlatfrom = PublicDefine.LOGON_PLATFROM_VISITOR;
//             LogonInfo.logonType = PublicDefine.LOGON_PLATFROM_VISITOR;
//             LogonInfo.logonMachineID = MultiPlatform.getInstance().getUUID();

//             cc.log(pFailInfo.szDescribeString);
//             ExternalFun.getToastLayer().showToast(2, pFailInfo.szDescribeString);
//          }
//       }
//       else if (CMD_Define.MDM_STATUS_SERVICE == event.MainCmdID) {
//          if (CMD_Define.SUB_MB_SEND_KIND_ITEM == event.SubCmdID) {
//             GlobalUserItem.listGameInfo = [];
//             var pDataBuff: msgHead = new msgHead();
//             var pInfo = pDataBuff.read(event.Data);
//             var ItemNum = pInfo.wItemCount;
//             cc.log("SUB_MB_SEND_KIND_ITEM", pInfo);
//             for (var i = 0; i < ItemNum; i++) {
//                var pGameKindItem: tagGameKindItem = new tagGameKindItem();
//                var info = pGameKindItem.read(event.Data);
//                GlobalUserItem.listGameInfo.push(info);
//                // if(info.dwKindID == PublicDefine.wKingID_TeenPatti){
//                //    GlobalUserItem.listGameInfo.push(info);
//                // }
//             }

//             cc.log("Game_item", GlobalUserItem.listGameInfo);
//             GlobalUserItem.setKindTypeMap(GlobalUserItem.listGameInfo);
//             if (pInfo.bIsFinish) {

//             }
//          }
//          else if (CMD_Define.SUB_CS_S_GET_ONLINE_COUNT == event.SubCmdID) {
//             var headCount: SUB_S_SendOnlieCount = new SUB_S_SendOnlieCount().read(event.Data);
//             var conutList: tagOnlineInfoServer[] = [];
//             for (var i = 0; i < headCount.wItemCount; i++) {
//                var itemCount: tagOnlineInfoServer = new tagOnlineInfoServer().read(event.Data);
//                conutList.push(itemCount);
//             }
//             ExternalFun.getEventCenter().emit("GET_ONLINE_COUNT", conutList);
//          }
//          else if (CMD_Define.SUB_CS_S_GET_USER_INFO == event.SubCmdID) {
//             var userInfo: tagIMUserInfo = new tagIMUserInfo().read(event.Data);
//             GlobalUserItem.lUserScore = userInfo.lUserScore;
//             GlobalUserItem.lUserInsure = userInfo.lUserInsure;
//             GlobalUserItem.lDiamond = userInfo.lDiamond;
//             GlobalUserItem.nAwardsTickets = userInfo.nAwardsTicket;
//             GlobalUserItem.wFaceID = userInfo.wFaceID;
//             GlobalUserItem.szFaceUrl = userInfo.strFaceUrl;


//             ExternalFun.getEventCenter().emit("MSG_UPDATE_WEATH");
//          } else if (CMD_Define.SUB_CS_S_SEND_USER_SCOREINFO == event.SubCmdID) {
//             cc.log("SUB_CS_S_SEND_USER_SCOREINFO");
//             var scoreInfo: SUB_S_SendUserScoreInfo = new SUB_S_SendUserScoreInfo().read(event.Data);
//             cc.log("SUB_CS_S_SEND_USER_SCOREINFO1",JSON.stringify(scoreInfo));
//             if (GlobalUserItem.dwUserID == scoreInfo.dwUserID) {
//                //GlobalUserItem.lUserScore = scoreInfo.lUserScore;
//                GlobalUserItem.lUserInsure = scoreInfo.lUserInsure;
//                GlobalUserItem.lUserScore = scoreInfo.lUserScore + scoreInfo.lUserInsure;
//                GlobalUserItem.lUserScore = parseFloat(GameTool.getGoldText2(GlobalUserItem.lUserScore));
//             }
//             cc.log("SUB_CS_S_SEND_USER_SCOREINFO2",GlobalUserItem.lUserScore);
//             //GlobalUserItem.scoreInfo = scoreInfo.dwUserID


//             ExternalFun.getEventCenter().emit("MSG_UPDATE_WEATH");
//          }
//          else if (CMD_Define.SUB_CS_S_SEND_INTERPROPERTY == event.SubCmdID) {
//             var head: tagInterPropertyHead = new tagInterPropertyHead().read(event.Data);
//             for (var i = 0; i < head.wItemCount; i++) {
//                var item: tagInterPropertyItem = new tagInterPropertyItem().read(event.Data);
//                GlobalUserItem.interactList["" + item.dwPropertyID] = item;
//                GlobalUserItem.interactCost = item.lGoldRatio;
//             }
//          }
//          else if (CMD_Define.SUB_CS_S_SEND_GAME_RECORD == event.SubCmdID) {
//             cc.log("******SUB_CS_S_SEND_GAME_RECORD:", event.Data);
//             let data: tagTotalGameRecord = new tagTotalGameRecord().read(event.Data);
//             // 存储数据
//             let mHallRecord: hallGameRecord = new hallGameRecord();

//             cc.log("data:", data);
//             for (let mi: number = 0; mi < data.wCount; mi++) {
//                let mRecordData: tagServerGameRecord = new tagServerGameRecord().read(event.Data, false);
//                // cc.log("mRecordData:", mRecordData);
//                mHallRecord.serverRecord.push(mRecordData);
//             }

//             mHallRecord.wServerID = data.wServerID;
//             mHallRecord.cbGameStatus = data.cbGameStatus;
//             mHallRecord.cbTimeLeave = data.cbTimeLeave;
//             mHallRecord.wCount = data.wCount;
//             GlobalUserItem.hallGameRecord.push(mHallRecord);

//          }
//          else if (CMD_Define.SUB_MB_SEND_SERVER_ITEM == event.SubCmdID) {
//             GlobalUserItem.listRoomInfo = [];
//             var pDataBuff: msgHead = new msgHead();
//             var pInfo = pDataBuff.read(event.Data);
//             var ItemNum = pInfo.wItemCount;
//             cc.log("Server_item", pInfo);

//             for (var i = 0; i < ItemNum; i++) {
//                var pGameItem: tagGamelevelOption = new tagGamelevelOption();
//                var Info = pGameItem.read(event.Data);
//                // if(Info.dwKindID == PublicDefine.wKingID_TeenPatti){

//                // }
//                GlobalUserItem.listRoomInfo.push(Info);
//             }
//             cc.log("ss", GlobalUserItem.listRoomInfo);
//             GlobalUserItem.nCurrentIsInGame = 0;
//             if (pInfo.bIsFinish) {
//                cc.log("大厅断线重连！", GlobalUserItem.nCurrentServerID);
//                if (0 == GlobalUserItem.nCurrentServerID) {
//                   GlobalUserItem.isGameReConnet = false;
//                   this._viewFrame.enterPlazaReconnect();
//                   SceneManager.getInstance().hideWaitLayer();
//                }
//                else {
//                   GameFrameEngine.getInstance().m_bSendOption = false;
//                   //登录房间
//                   if (null != GameFrameEngine.getInstance().getViewFrame()) {
//                      cc.log("大厅断线重连1");
//                      GlobalUserItem.nCurrentIsInGame = 1;
//                      GameFrameEngine.getInstance().onLogonRoomByServerID(GlobalUserItem.nCurrentServerID);
//                   } else {
//                      cc.log("大厅断线重连2");
//                      GlobalUserItem.isGameLogonReConnet = true;
//                      GlobalUserItem.nCurrentIsInGame = 2;
//                      this._viewFrame.enterPlaza();
//                   }
//                   SceneManager.getInstance().hideWaitLayer();
//                }

//             }
//          }
//       }
//       else if (CMD_Define.MDM_LOGIC_PROPERIY_SERVICE == event.MainCmdID) {
//          if (CMD_Define.SUB_PROPERIY_LIST == event.SubCmdID) {
//             var pPropBuff: CMD_GP_PropertList = new CMD_GP_PropertList();
//             var pPropInfo = pPropBuff.read(event.Data);
//             var ItemNum = pPropInfo.dwItemCount;

//             for (var i = 0; i < ItemNum; i++) {
//                var pPropItem: tagPropertyItem = new tagPropertyItem();
//                var propInfo = pPropItem.read(event.Data);
//                GlobalUserItem.listPropInfo.push(propInfo);
//             }

//             if (pPropInfo.cbFhish) {

//             }
//          }
//       }

//    }
// }
