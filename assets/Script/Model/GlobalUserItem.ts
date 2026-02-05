
import { log, sys } from "cc";
import { AudioPlay } from "../External/AudioPlay";
import { ExternalFun } from "../External/ExternalFun";
import { HeartManager } from "../External/HeartManager";
import { md5 } from "../External/md5";
import { MultiPlatform } from "../External/MultiPlatform";
import { WebapiCountdown } from "../External/WebapiCountdown";
import GameTool from "../Game/GameTool";
import { CMD_CS_S_SystemMessage } from "../Head/CMD_GameServer";
import { tagGameKindItem, tagGamelevelOption } from "../Head/CMD_Logon";
import { hallGameRecord } from "../Head/CMD_Property";
import { KoEventConf } from "./HallConst";
import { PropertyFrame } from "./PropertyFrame";
import { PublicDefine } from "./PublicDefine";
import { GlobalLanText } from "../Lan/GlobalLanText";

//全局信息
export class GlobalUserItem {

    //begin ts端修改后，安卓端也需要修改
    public static appkey: string = "1001";

    public static gJInfo:any = {};
    // 推广用的
    public static fbclid = ""
    public static ttclid = ""

    public static webUuid = ""

    // public static appkey: string = "8001";
    
    public static androidpackageName: string = "com.z9slots.game";//必要，后续转从安卓端获取
    public static androidjsbName: string = "XAICoUxMas";
    public static androidClassName: string = "/CLoveLILIgoKeyPP";
    //begin ts端修改后，安卓端也需要修改

    //begin发布不同版本的时候修改
    // public static isH5PublishPlatform:boolean = false;
    //end发布不同版本的时候修改
    
    public static agreementUrl: string = "https://sites.google.com/view/indiarummyunionun";//后台获取
    public static policyUrl: string = "https://sites.google.com/view/indiarummyunion";//后台获取

    public static szJsonConfig = null;
    public static bOpenShare = 1;

    public static regscore = 2000;//注册金额 动态改变
    public static serviceurl = "https://wa.me/+918867167553/?text=${text}";

    public static clientUser = null;

    public static downApkUrl = ""
    public static nowScene = null;
    public static playGameNumber = 0;
    public static firstAPPStart = false;
    public static firstAPPTime: Date = null;
    public static LoginTime: Date = null;
    public static intoGameTime: Date = null;
    public static firstShow7Days = true;
    public static bWithout100 = false;

    public static bfirstOpenRoomInfo = false;
    public static bfirstOpenRoomInfo_AK47 = false;
    public static bfirstOpenRoomInfo_ShortCard = false;
    public static nCurrentIsInGame = 0;

    // public static shareConfig = null;

    public static firstWithdrawShow = false;
    public static wFaceID: number = 0; 						//头像标识
    public static cbGender: number = 0;  					//用户性别
    public static dwCustomID: number = 0;  					//自定头像
    public static dwUserID: number = 0;  					//用户 I D
    public static dwGameID: number = 0;  					//游戏 I D
    public static szAccounts: string = "";  					//用户帐号
    public static szNickName: string = "";  					//用户昵称
    public static szSign: string = "";                       //用户签名
    public static szMobile: string = "";                       //用户手机号

    public static cbNewAccount: number = 0;
    public static szGameToken: string = "";
    public static email: string = "";
    public static mobile: string = "";
    public static firstAdd: boolean = false;
    public static firstLoginHall = true;
    public static tmpPayPirce = 0;
    public static ConfigID = null;
    public static configtype = null;
    public static bOpenDoubleRecharege = 0;//没钱被游戏踢出的时候会改变状态，向服务器获取doubleRecharegeTag。1去获取
    public static hallMgsType = 0;
    public static msgInfo_tmp: CMD_CS_S_SystemMessage = null;
    public static changeGameOutInfo = null;
    public static _opensocketId = null;
    public static m_newVipLevel = 0;
    // aj info
    public static adjustWeb_aid = 0;
    public static adjustWeb_uid = 0

    // 是否有首充
    public static m_HaveFirstCharge = true;
    //是否从游戏中退出 提示引导
    public static bBackFromGame = false;
    //控制提现引导只谈一次
    public static bWithdrawalGuidanceSuccess = false;
    // 是否充值过(1为充值过)
    public static bFirstRecharge = false;
    // 首充礼包状态
    public static firstChargeGiftState = false;
    // 首充礼包签到活动结束
    public static bSignInFlag = false;
    // 登录游戏次数
    public static gameLogonTimes = 1;

    //玩家信息  新
    public static userInfoData = null;
    public static gameKindId = 0;
    public static dwUserRight = 0;
    //商城CPF
    public static shopModifyCPFInfo = null;

    // 当前选择的游戏信息
    public static curGameInfo = null;

    public static needStartGameOnce = false;

    public static nClientVersion = 101122049;

    public static szDynamicPass = "";
    // 游戏服务器地址 + 端口吧
    public static gameServerAddr = "";
    public static gameServerPort = 0;
    //哪个游戏里面
    public static dwCurEnterGameLevel;

    // host + port
    public static H5ServerAddr;

    public static expressAniLimit;
    // 是否在游戏中 重连
    public static bConnectInGame = false;

    public static m_gameListInfo = [];
    public static gameTypeList = [];
    public static m_netGameList = [];
    public static m_netFunkyGameList = [];
    public static hallMainInfo:any;

    public static shopConfList = [];
    public static bindphonereward = 0;
    public static minaddcashward = 0;

    private static _quickEnterInfo: Array<any> = [];
    public static noticeWebGame = 0;
    
    public static eventMap: Map<string, string> = null;
    public static getEventId(key: string): string {
        if (GlobalUserItem.eventMap == null) {
            GlobalUserItem.eventMap = new Map();
            GlobalUserItem.eventMap[KoEventConf.EVENT_OPEN_PAY] = "spmt1k";
            GlobalUserItem.eventMap[KoEventConf.EVENT_ALLACCOUNT_LOGON] = "4nbyzi";

            GlobalUserItem.eventMap[KoEventConf.EVENT_DOUBLEADD_OPEN] = "";
            GlobalUserItem.eventMap[KoEventConf.EVENT_DOUBLEADD_CLICK] = "";
            GlobalUserItem.eventMap[KoEventConf.EVENT_VIP7DAYS_OPEN] = "";
            GlobalUserItem.eventMap[KoEventConf.EVENT_VIP7DAYS_ADD] = "";
        }
        return GlobalUserItem.eventMap[key] ? GlobalUserItem.eventMap[key] : "";
    }

    public static isLockRoom(){
        return (GlobalUserItem.dwLockServerID != 0 && GlobalUserItem.dwKindID != 0)
    }
    // main and hall version
    public static m_MainVersion = "1.0.0.0"
    public static m_HallVersion = "1.0.0.0"
    // todo
    public static m_HallNextVersion = "1.0.0.0";
    // 是否是首次登陆
    public static packageGoHomeCnt = 0;
    public static showPopLogonLb = [];
    public static activityAlertData = [];
    public static firstInitScore = 0;
    public static isAlreadyEnter = false;
    public static isFirstLogon(){
        log("[GlobalUserItem.isFirstLogon]", GlobalUserItem.gameLogonTimes)
        log("[GlobalUserItem.packageGoHomeCnt]", GlobalUserItem.packageGoHomeCnt)
        // return true;
        return (GlobalUserItem.packageGoHomeCnt == 1 && GlobalUserItem.gameLogonTimes == 1)
    }
    //add功能
    public static addQuickRoom(info) {
        if (!info) return;
        var curKey = info.wServerLevel + info.wServerType * 10000;
        for (var i = 0; i < this._quickEnterInfo.length; i++) {
            var key = this._quickEnterInfo[i].wServerLevel + this._quickEnterInfo[i].wServerType * 10000;
            if (curKey == key) {
                this._quickEnterInfo.splice(i, 1);
            }
        }
        this._quickEnterInfo.unshift(info);
        if (this._quickEnterInfo.length > 6) {
            this._quickEnterInfo.pop();
        }
        sys.localStorage.setItem("recentRoomList", JSON.stringify(this._quickEnterInfo));
        GlobalUserItem.nCurrentKindID = info.dwKindID;
        GlobalUserItem.nCurrentServerLevel = info.wServerLevel;
        GlobalUserItem.nCurrentServerID = info.wServerID;
        GlobalUserItem.nCurrentServerType = info.wServerType;
    }
    public static set quickEnterInfo(info: any) {
        if (!info) return;
        this._quickEnterInfo = info;
    }
    public static get quickEnterInfo() {
        return this._quickEnterInfo;
    }
    public static initOldRoomList() {
        GlobalUserItem.loadOldRoomList();
        if (GlobalUserItem.quickEnterInfo.length == 0) {
            var info = GlobalUserItem.getMinRoomByKindID(PublicDefine.wKingID_TeenPatti);
            if (info) GlobalUserItem.addQuickRoom(info);
        }
    }
    public static loadOldRoomList() {
        var list = sys.localStorage.getItem("recentRoomList");
        if (list) {
            try {
                GlobalUserItem._quickEnterInfo = JSON.parse(list);
            } catch (e) {

            }
        }
    }

    public static _bauAutoLoginout = false;
    public static set bauAutoLoginout(status) {
        this._bauAutoLoginout = status;
    }
    public static get bauAutoLoginout() {
        return this._bauAutoLoginout;
    }

    public static get LaodingDecs() {
        var arr = [
            GlobalLanText.getStr("globalUserIten_str1"),//"Keep a record of your wins and losses."
            GlobalLanText.getStr("globalUserIten_str2"),//"Start with a sizable bankroll.",
            GlobalLanText.getStr("globalUserIten_str3"),//"Play as much as possible to improve your skills.",
            GlobalLanText.getStr("globalUserIten_str4"),// "Establish a win goal AND Stay focused.",
            GlobalLanText.getStr("globalUserIten_str5"),// "Quit while you’re ahead.",
            GlobalLanText.getStr("globalUserIten_str6"),// "Be willing to take a risk.",
            GlobalLanText.getStr("globalUserIten_str7"),// "Learn to deal with losing.",
        ];
        // var arr = [
        //     "Cosmetics are a fun way to show individual personality between players",
        //     "Wraith is always in the trial but is too shy to come and say hello",
        //     "If you hear laughter, the clown is currently in the porta potty doing something",
        //     "The stronger side is the one you are not currently playing",
        // ];
        // var arr = [
        //     ""
        // ];
        return arr;
    }

    public static szUserDataJson = null;
    public static setUserDataJson(json) {

        var jsuserdatainfo = JSON.parse(json);
        GlobalUserItem.szUserDataJson = jsuserdatainfo;
        // var usocre = jsuserdatainfo.UserScore;
        // var lUserInsure = jsuserdatainfo.UserInsure;
        // GlobalUserItem.lUserScore = usocre + lUserInsure;
        // GlobalUserItem.lUserScore = parseFloat(GameTool.getGoldText2(GlobalUserItem.lUserScore));
        // GlobalUserItem.lUserInsure = parseFloat(GameTool.getGoldText2(lUserInsure));
        // LogonInfo.logonGold = GlobalUserItem.lUserScore;

        GlobalUserItem.szUserDataJson.CanCashBack = parseFloat(GameTool.getGoldText2(GlobalUserItem.szUserDataJson.CanCashBack));
        GlobalUserItem.szUserDataJson.CashBack = parseFloat(GameTool.getGoldText2(GlobalUserItem.szUserDataJson.CashBack));
    }

    public static lUserScore: number = 0;  					//用户金币

    // 是否来自商城充值
    public static isFromShopRecharge = false;
    public static posArr = [];
    //财富信息
    public static lUserInsure: number = 0;  				//用户银行
    public static lDiamond: number = 0;  					//钻石
    ////////////只用于提现--林
    public static lUserCashOut: number = 0;                  //提现金币
    public static lUserUnCashout: number = 0;                //不能提现金币
    public static lAllUserScore: number = 0;                 //总的金币

    //扩展信息
    public static cbInsureEnabled: number = 0;  			//银行使能标识
    public static cbIsAgent: number = 0;  					//代理标识
    public static cbMoorMachine: number = 0;  				//锁定机器

    //约战房相关卡
    public static dwLockServerID: number = 0;  				//锁定房间
    public static dwKindID: number = 0; 					//游戏类型
    public static dwSpreaderID: number = 0; 				//代理ID


    public static dwLastLockRoom: number = 0; 				//上次锁房房间，方便拉回

    public static nAwardsTickets: number = 0;
    public static channelVersionCode = "teenpattisweety";
    public static channel_FB = "teenpattisweety_FB";
    public static gameName: string = "teenpattisweety";
    public static gameName1: string = "";
    public static bigFunAppid = 20091;//bigfun appid名字
    public static gyType = PublicDefine.gy_type_adjust;

    public static TDType = PublicDefine.gy_type_TD;

    public static isShowLog = true
    public static showLog(...data){
        if(GlobalUserItem.isShowLog){
            console.log(JSON.stringify(data));
        }
    }
    public static bAFGuyin = false;
    public static isBdPhone = false;
    public static isShowLuckTun = false;
    public static isBankruptcy = false;
    public static isBankruptcyPop = false;
    public static isFirstRecharge = false
    public static isLimitedTimeGift = false
    public static m_BankruptcyActData = null;
    public static m_LimitedGifgActData = null;
    public static setFTAInfo(){
        if(sys.isBrowser){
            let retUrl = window.location.search
            console.log("[setFTAInfo] retUrl", retUrl);
            if(retUrl && retUrl.indexOf("?") != -1){
               let retInfo1 = retUrl.split("?")[1].split("&")

               for (let index = 0; index < retInfo1.length; index++) {
                  if(retInfo1[index].indexOf("=") != -1){
                    let str1 = retInfo1[index].split("=")
                    if(str1[0] == "fbclid"){
                        GlobalUserItem.fbclid = str1[1];
                    }else if(str1[0] == "ttclid"){
                        GlobalUserItem.ttclid = str1[1];
                    }else if(str1[0] == "appkey"){
                        GlobalUserItem.appkey = str1[1];
                    }else if(str1[0] == "uuid"){
                        GlobalUserItem.webUuid = str1[1];
                    }
                  }else{
                    log("[setFTAInfo] not found '='")
                  }
               }
            }

            // console.log("[setFTAInfo]GlobalUserItem.fbclid", GlobalUserItem.fbclid)
            // console.log("[setFTAInfo]GlobalUserItem.ttclid", GlobalUserItem.ttclid)
            // console.log("[setFTAInfo]GlobalUserItem.appkey", GlobalUserItem.appkey)

         }

    }
    // 所有活动的信息
    public static m_gActivityConfig = null;
    public static getActInfoByName(name = ""){
        if(name != ""){
            if(GlobalUserItem.m_gActivityConfig){
                for (let index = 0; index < GlobalUserItem.m_gActivityConfig.length; index++) {
                    const element = GlobalUserItem.m_gActivityConfig[index];
                    if(element["label"] == name){
                        return element;
                    }
                }
            }
        }else{
            log("input a name here!")
        }
        return null;
    }

    public static getActInfoByName1(name = ""){
        if(name != ""){
            if(GlobalUserItem.m_gActivityConfig){
                for (let index = 0; index < GlobalUserItem.m_gActivityConfig.length; index++) {
                    const element = GlobalUserItem.m_gActivityConfig[index];
                    if(element["label"] == name){  //此物有毒 2024.6.12 element["name"] == name
                        return element;
                    }
                }
            }
        }else{
            log("input a name here!")
        }
        return null;
    }

    //  更新红点显示
    public static updateActNumByName(actname, num){
        for (let index = 0; index < GlobalUserItem.m_gActivityConfig.length; index++) {
            if(GlobalUserItem.m_gActivityConfig[index].label == actname){
                GlobalUserItem.m_gActivityConfig[index].data.number == num;
                break
            }
        }
    }
    //////渠道名字
    private static _channelCode = GlobalUserItem.channelVersionCode;//会变化，根据归因传过来的code
    public static get channelCode() {
        // // var channellocalsv = sys.localStorage.getItem("af_media_source");
        // if(sys.isNative){
        //     // if(!channellocalsv){

        //     // }else{
        //     //     if(channellocalsv){
        //     //         this._channelCode = channellocalsv;
        //     //     }
        //     // }
        //     let jsInfo = GlobalUserItem.getAFGuiyinObject();
        //     // data = `{"retargeting_conversion_type":"none","is_incentivized":"false","orig_cost":"0.0","is_first_launch":false,"af_click_lookback":"7d","saa":"1","af_web_dp":"http://hotlink.tpeternal.com:100/gamesrc/TeenPattiEternal/rmtt.apk","iscache":true,"click_time":"2022-10-15 09:39:29.914","af_android_url":"http://hotlink.tpeternal.com:100/gamesrc/TeenPattiEternal/rmtt.apk","match_type":"probabilistic","onboarding_creation_ts":"1665827545914","shortlink":"ltdzrp9r","install_time":"2022-10-15 09:45:47.293","media_source":"my_media_source","af_status":"Non-organic","cost_cents_USD":"0","sbb":"tt","campaign":"None","is_retargeting":"false"}`;
        //     // let data = `{"orig_cost":"0.0","is_first_launch":true,"af_click_lookback":"30d","click_time":"2022-11-21 17:00:14.259","campaign_id":"18953294093","lat":"0","install_time":"2022-11-22 00:49:14.085","media_source":"googleadwords_int","ad_event_id":"ClxDajBLQ1FpQTRPeWJCaEN6QVJJc0FJY2ZuOW5UQ0NROE1Ib1I1SXp6bjFlYXVmeDlCdDN1dWFnSm1DTU1pUVZ0WkpDTXNqZUpPZnFzckdvYUF0clZFQUx3X3djQhITCKfY_9PIwPsCFWOT7QodavEMExjmicqGKSACKI2i0c1GMlhDajRLRUFpQTRPeWJCaEQ4enFlNXU5R083RndTSmdDQ3NFUUpMeDFhVWdUalN2TEhxSzVndExKNjdvZHF0Njh1eVduZDFNX3Y4bS0tWnNzR0dnTHlReGdC","af_siteid":"YouTubeVideos","af_status":"Non-organic","af_ad_id":"","af_reengagement_window":"30d","click-timestamp":"1669050014259","campaign":"Teen Patti Acer_IN_111701_2.5","af_ad_type":"ClickToDownload","af_adset_id":"148832328852","retargeting_conversion_type":"none","network":"Youtube","iscache":true,"external_account_id":9745835554,"match_type":"srn","af_channel":"ACI_Youtube","af_viewthrough_lookback":"1d","af_c_id":"18953294093","cost_cents_USD":"0","af_adset":"Ad group 1","af_ad":""}`;
        //     // jsInfo = JSON.parse(data);
        //     if(jsInfo){
        //         try{
        //             if(jsInfo["af_status"] != "Organic"){
        //                 if(jsInfo.media_source == "Facebook Ads" || jsInfo.media_source == "googleadwords_int" || jsInfo.media_source == "restricted"){
        //                     // GlobalUserItem.channelVersionCode;
        //                 }else{
        //                     this._channelCode = jsInfo.media_source || GlobalUserItem.channelVersionCode;
        //                 }
        //                 // sys.localStorage.setItem("af_media_source",this._channelCode);
        //             }
        //         }catch(e){

        //         }
        //     }
        // }
        // else{
        // }
        return this._channelCode;
    }
    public static afGyinObj = null;
    public static getAFGuiyinObject() {
        if (!GlobalUserItem.afGyinObj) {
            var data = MultiPlatform.getInstance().getReferrer2();
            if (data) {
                try {
                    let jsInfo = JSON.parse(data);
                    this.afGyinObj = jsInfo;
                } catch (e) {

                }
            }
        }
        return this.afGyinObj;
    }
    public static shareCode() {
        var sharecode = "";
        var data = GlobalUserItem.getAFGuiyinObject();
        if (data) {
            if (data.sid) {
                sharecode = data.sid;
            }
        }
        return sharecode;
    }
    public static getBguiYin() {
        var bguiyin = "";
        var data = GlobalUserItem.getAFGuiyinObject();
        if (data) {
            if (data.af_status) {
                bguiyin = data.af_status || "";
            }
        }
        return bguiyin;
    }
    public static getGYmedia_source() {
        var media_source = "";
        var data = GlobalUserItem.getAFGuiyinObject();
        if (data) {
            if (data.media_source) {
                media_source = data.media_source || "";
            }
        }
        return media_source;
    }
    public static AFOnEvent(eventName) {
        MultiPlatform.getInstance().setAFEvent(eventName);
    }

    public static set channelCode(channelCode) {
        this._channelCode = channelCode;
    }


    public static channelUnknow = GlobalUserItem.channelVersionCode;
    ////////////////////////////////////////////////////////////////////
    // public static channelCode = "rummytown";
    public static bigFunKey = "2736hghgasd";
    public static SCENE_TAG = null;

    public static TDattributedeviceid = "";//服务器返回的用于支付事件的确定值

    public static attributedeviceid = 0;//服务器返回的用于支付事件的确定值

    // 支付url
    public static sPayDomain = ""    //注意以斜杠结尾
    // google 版本开关，1是a面，0是b面
    public static bGGcheck = 0;
    // 提现开关
    public static openwithdrawal = false;
    //是否开启faceBook登录
    public static bOpenFaceBookLogon = false;
    //是否开启游客登录
    public static bOpenGuestLogon = true;
    // 是否是真打赏
    public static bOpenRealTip = true;
    // 机器人头像地址
    public static sRobotHeadUrlPath = "http://de7fnmjt6i8tp.cloudfront.net/pic/fb/";   //默认地址，实际会从服务器获取
    // 是否是有提现功能
    public static bOpenWithdraw = true;
    // 是否是有UPI提现功能
    public static bOpenUpi = true;
    // 是否上报错误
    public static bSendError = false;
    public static roomInfo = null;

    public static openaddcash = false;  // 商城开关（不需要）  
    public static openPaomadeng = 1;        // 跑马灯开关（不需要）
    public static bOpenPractice = 0;        // 游戏练习场开关（不需要）
    public static bUsePaySDK: number = 0;
    public static bNativeSwitch = false;
    public static openSign = 1;//默认开
    public static openCashBack = 1;//先开着
    public static openVip7Days = 1;
    public static bHeadVipTag = 1;
    public static kefuType = 1;
    public static hotadsqz = "http://hotlink.tpeternal.com:100/gamesrc/";
    public static hotupdateAdress = GlobalUserItem.hotadsqz + GlobalUserItem.gameName;
    // public static hotupdateAdress = "https://cdna.wolfmedia.in/JZGame/HotResouces/TeenPattiHoldem";


    public static initConfig() {
        this.bGGcheck = 1;
        this.openwithdrawal = false;
        this.bOpenFaceBookLogon = false;
        this.bOpenGuestLogon = true;
        this.bOpenRealTip = true;
        this.sRobotHeadUrlPath = "http://de7fnmjt6i8tp.cloudfront.net/pic/fb/";   //默认地址，实际会从服务器获取
        this.bOpenWithdraw = true;
        this.bOpenUpi = true;
        this.bSendError = false;

        this.openaddcash = false;
        this.bOpenPractice = 1;
        //默认不用sdk
        this.bUsePaySDK = 0;
        this.openSign = 1;
        this.openVip7Days = 1;
        this.bHeadVipTag = 1;
        this.openCashBack = 1;
        this.kefuType = 1;
    }
    public static setUsePaySDK() {
        MultiPlatform.getInstance().setUsePaySDK(GlobalUserItem.bUsePaySDK);
    }
    public static getAndroidInfo() {
        // debug.setDisplayStats(false);
        // GlobalUserItem.deviceModel = MultiPlatform.getInstance().getDeviceModel();


        GlobalUserItem.androidId = MultiPlatform.getInstance().getAndroidID();

        
        GlobalUserItem.aaid = MultiPlatform.getInstance().getAAID();
        // GlobalUserItem.deviceVersion = MultiPlatform.getInstance().getDeviceVersion();
        GlobalUserItem.channelVersionCode = MultiPlatform.getInstance().getChannelName() ? MultiPlatform.getInstance().getChannelName() : GlobalUserItem.channelVersionCode;
        GlobalUserItem.channelCode = GlobalUserItem.channelVersionCode;
        MultiPlatform.getInstance().setRefferGlobal();//获取归因过来的渠道
        GlobalUserItem.clientip = MultiPlatform.getInstance().getIP();
        GlobalUserItem.netDec = MultiPlatform.getInstance().getWifiOrMobileDec();
        GlobalUserItem.showLog("getMultiPlatform Data");
        GlobalUserItem.showLog("deviceModel", GlobalUserItem.deviceModel);
        GlobalUserItem.showLog("androidId", GlobalUserItem.androidId);
        GlobalUserItem.showLog("aaid", GlobalUserItem.aaid);
        GlobalUserItem.showLog("deviceVersion", GlobalUserItem.deviceVersion);
        GlobalUserItem.showLog("channelCode", GlobalUserItem.channelCode);
        GlobalUserItem.showLog("netDec", GlobalUserItem.netDec);

        // var batteryInfo = MultiPlatform.getInstance().getBatteryInfo();
        // var wifi_Num = MultiPlatform.getInstance().getWifiInfo();
        // log("batteryInfo",batteryInfo);
        // log("wifi_Num",wifi_Num);
    }
    public static TDOnEvent(eventName, valueName = "", value = "") {
        // if (valueName.length > 0 && value.length == 0) {
        //     value = valueName
        // }
        // MultiPlatform.getInstance().TDOnEvent(eventName, valueName, value);
    }

    public static _OpenGameList = [];
    public static get OpenGameList() {
        return this._OpenGameList;
    }
    public static set OpenGameList(list) {
        this._OpenGameList = list;
    }
    private static _openGameKindMaskList = [];
    public static get OpenGameKindMaskList() {
        return this._openGameKindMaskList;
    }
    public static set OpenGameKindMaskList(list) {
        this._openGameKindMaskList = list;
    }


    private static _GetSwitch = false;
    public static get GetSwitch() {
        return GlobalUserItem._GetSwitch;
    }
    public static set GetSwitch(isSwitch) {
        GlobalUserItem._GetSwitch = isSwitch;
    }

    public static PayPassageId = null;
    private static _isApp = true;
    public static get isApp() {
        var isTrue = false;
        if (sys.platform == sys.Platform.MOBILE_BROWSER || sys.platform == sys.Platform.DESKTOP_BROWSER) {
            var searchURL = window.location.search;
            if (searchURL.length > 0) {
                searchURL = searchURL.substring(1, searchURL.length);
                var targetPagekey = searchURL.split("&");
                var isapp = "";
                for (var i = 0; i < targetPagekey.length; i++) {
                    var key = targetPagekey[i].split("=")[0];
                    var value = targetPagekey[i].split("=")[1];
                    if (key == "isapp") {
                        isapp = value;
                    }
                }
                if (isapp == "1") {
                    isTrue = true
                } else {
                    isTrue = false;
                }
            } else {
                isTrue = true;
            }
        } else {
            isTrue = true;
        }
        return isTrue;
    }
    public static timeOfGoBack: number = 0;
    public static outTimeOfGoBackground: number = 0;
    ///////////设备信息
    public static androidId: string = "";
    public static deviceModel: string = "";
    public static aaid: string = "";
    public static deviceVersion: string = "";
    public static clientip: string = "";
    public static netDec: string = "";//wifi还是移动网络

    //游戏列表
    public static listGameInfo = [];
    //默认的游戏列表 只能写死不能根据服务器发过来的来显示，因为要多渠道管理
    public static bExitKindID(wKindID) {
        var arr: Array<any> = this.getDefaultKindList();
        var index = arr.indexOf(wKindID);
        return index >= 0;
    }
    //gamelist的图标
    public static getDefaultKindList() {
        var arr = [PublicDefine.wKingID_TeenPatti,
        PublicDefine.wKingID_TeenPatti_Blind,
        PublicDefine.wKingID_Rummy,
        PublicDefine.wKingID_AndarBahar,
        PublicDefine.wKingID_TPWar,
        PublicDefine.wKingID_TPJoker,
        PublicDefine.wKingID_TPAK47,
        PublicDefine.wKingID_TPShortcard,
        PublicDefine.wKingID_TexasCowboy,
        ];
        return arr;
    }
    public static getDefaultGList() {
        var defaultGList;
        defaultGList = [PublicDefine.wKingID_Rummy, PublicDefine.wKingID_TeenPatti, PublicDefine.wKingID_AndarBahar];
        return defaultGList;
    }
    public static getDefaultKMaskList() {
        var defaultGList = [];
        // defaultGList = [PublicDefine.wKindMask_Rummy,PublicDefine.wKindMask_TeenPatti,PublicDefine.wKindMask_AndarBahar,PublicDefine.wKindMask_CallBreak];      
        if (this.gameInfoKindTypeMap[PublicDefine.wKindMask_TeenPatti]) defaultGList.push(PublicDefine.wKindMask_TeenPatti);
        if (this.gameInfoKindTypeMap[PublicDefine.wKindMask_AndarBahar]) defaultGList.push(PublicDefine.wKindMask_AndarBahar);
        if (this.gameInfoKindTypeMap[PublicDefine.wKindMask_Rummy]) defaultGList.push(PublicDefine.wKindMask_Rummy);

        if (this.gameInfoKindTypeMap[PublicDefine.wKindMask_TexasCowboy]) defaultGList.push(PublicDefine.wKindMask_TexasCowboy);
        if (this.gameInfoKindTypeMap[PublicDefine.wKindMask_TPWar]) defaultGList.push(PublicDefine.wKindMask_TPWar);
        return defaultGList;
    }

    public static gameInfoKindTypeMap = Object.create(null);
    public static setKindTypeMap(list: Array<tagGameKindItem>) {
        var gtMap = Object.create(null);
        for (let i = 0; i < list.length; i++) {
            var kindtype = list[i].wKindMask;
            if (!gtMap[kindtype]) gtMap[kindtype] = [];
            if (kindtype == PublicDefine.wKindMask_TeenPatti) {
                gtMap[kindtype][list[i].wSortID] = list[i].dwKindID
            } else {
                gtMap[kindtype].push(list[i].dwKindID);
            }
        }
        var kindtpList = gtMap[PublicDefine.wKindMask_TeenPatti]
        if (kindtpList) {
            var idx = kindtpList.indexOf(PublicDefine.wKingID_TeenPatti);
            if (idx >= 0) {
                var tp = kindtpList.splice(idx, 1);
                kindtpList.unshift(tp[0]);
            }
        }
        this.gameInfoKindTypeMap = gtMap;
    }
    //房间列表
    public static listRoomInfo: tagGamelevelOption[] = [];
    public static _onlineNameRegularMap = null;//模拟名字
    public static _onlineNamePracticeMap = null;//模拟名字

    //道具列表
    public static listPropInfo = [];

    //玩法列表
    public static listRule = [];

    //广告列表
    public static listAD = [];

    //首充列表
    public static listFirstPay = [];

    //游戏版本号
    public static gameListVersion = [];
    //当前房间serverID
    public static nCurrentServerID: number = 0;
    //当前游戏ID
    public static nCurrentKindID: number = 0;
    //当前游戏等级
    public static nCurrentServerLevel: number = -1;
    public static nCurrentServerType: number = -1;

    //第三方登陆标识
    public static bThirdPartyLogin: boolean = false;
    //第三方头像链接
    public static szFaceUrl: string = "";
    public static szIpAdress: string = "";
    public static channelName: string = "";

    //声音相关
    public static bSoundAble: boolean = true;
    public static bEffectAble: boolean = true;
    public static bVibration: boolean = true;
    public static nSound: number = 1;
    public static nEffect: number = 1;

    // 震动
    public static bShake:boolean = true;
    //登录方式
    public static nLogonPlatfrom: number = 0;

    //客服配置
    public static Phone: string = "";  					//电话
    public static WeiXin: string = "";  			    //微信
    public static QQ: string = "";  					//qq
    public static Link: string = "";  					//二维码图片地址s
    public static ServerLink: string = "";  			//第三方客服地址

    //推广链接
    public static SpreaderLink: string = "";

    //排行榜奖励配置
    public static listRankReward = [];

    //上周排名
    public static listGoldRankLastWeek = [];            //金币排行
    public static listPlayRankLastWeek = [];            //牌局排行

    //支付方式配置
    public static PhyTypeList = [];

    public static isGameReConnet: Boolean = false;  		//是否是断线重连
    public static isGameLogonReConnet: Boolean = false;  	//是否是断线重连后重新登录

    public static wechatInfo: Object = null;
    public static faceBookInfo: Object = null;

    public static interactList: Object = {};//互动道具列表
    public static interactCost: number = 0;

    public static firstLogon: boolean = true;

    public static isGetAuth: boolean = false;            //是否正在获取微信授权，为true的话，进入后台不断网
    public static isBlindWx: boolean = false;            //是否正在绑定微信，为true的话，调用微信后发送绑定

    public static isHaveShowDaily: Boolean = false;  	//是否是断线重连后重新登录

    public static bIsPrivateMode = false;			    //判断游戏是不是私人房模式

    //银行相关
    public static lMinTableScore: number = 0;        //做桌最小分数
    public static lMaxTableScore: number = 0;        //做桌最大分数

    // public static _cbCurrentTag = 1;
    // public static get cbCurrentTag(){
    //     if(GlobalUserItem.bGGcheck){
    //         this._cbCurrentTag = 0;
    //     }else{
    //         this._cbCurrentTag = 1;
    //     }
    //     return this._cbCurrentTag;
    // }
    // public static cbCurrentTag:number = 1;
    public static getCurrentTagStr() {
        var moneyTag = GlobalUserItem.bGGcheck == 1 ? "" : GlobalLanText.getStr("public_coin_str");
        // var moneyTag = "";
        return moneyTag;
    }

    public static LoadData() {
        //声音设置
        let soundkey = 'bSoundAble';
        let effectkey = 'bEffectAble';
        log("=========bSoundAble", sys.localStorage.getItem(soundkey))
        log("=========bEffectAble", sys.localStorage.getItem(effectkey))
        if (sys.localStorage.getItem(soundkey)) {      
            GlobalUserItem.bSoundAble = sys.localStorage.getItem(soundkey) == 1;
        }
        else {
            GlobalUserItem.bSoundAble = true;
        }
        if (sys.localStorage.getItem(effectkey)) {            
            GlobalUserItem.bEffectAble = sys.localStorage.getItem(effectkey) == 1;
        }
        else {
            GlobalUserItem.bEffectAble = true;
        }

        if (sys.localStorage.getItem("bShake")) {            
            GlobalUserItem.bShake = sys.localStorage.getItem("bShake") == 1;
        }
        else {
            GlobalUserItem.bShake = true;
        }

        //音量设置
        GlobalUserItem.nEffect = sys.localStorage.getItem(effectkey);
        GlobalUserItem.nSound = sys.localStorage.getItem(soundkey);
        AudioPlay.getInstance().setVoiceVolume(GlobalUserItem.nSound ? GlobalUserItem.nSound : 1);
        AudioPlay.getInstance().setEffectsVolume(GlobalUserItem.nEffect ? GlobalUserItem.nEffect : 1);

        GlobalUserItem.initOldRoomList();
        if (GlobalUserItem.OpenGameList.length == 0)
            GlobalUserItem.OpenGameList = GlobalUserItem.getDefaultGList();
        if (GlobalUserItem.OpenGameKindMaskList.length == 0) {
            GlobalUserItem.OpenGameKindMaskList = GlobalUserItem.getDefaultKMaskList();
        }
    }

    public static resttData() {
        HeartManager.getInstance().clearHeartTimer()
        HeartManager.getInstance().clearPPTimer()

        GlobalUserItem.isBlindWx = false;
        GlobalUserItem.isGetAuth = false;
        GlobalUserItem.listRankReward = [];

        PropertyFrame.getInstance().m_listMyProperty = [];

        //银行存储密码
        // BankFrame.getInstance().m_bankPass = ""

        //上周排名
        GlobalUserItem.listGoldRankLastWeek = [];            //金币排行
        GlobalUserItem.listPlayRankLastWeek = [];            //牌局排行
        GlobalUserItem.szGameToken = null;
        LogonInfo.clearLogonInfo();
        sys.localStorage.removeItem('szGameToken');
        WebapiCountdown.getInstance().reset();
        this._onlineNameRegularMap = null;
        this._onlineNamePracticeMap = null;

    }

    public static clearListInof() {
        GlobalUserItem.listGameInfo = [];
        GlobalUserItem.listRoomInfo = [];
        GlobalUserItem.listPropInfo = [];
        GlobalUserItem.hallGameRecord = [];
    }


    static urlUnLoginSignParam() {
        // var formatdate = ExternalFun.formatDateTime();
        // log("unlogin sign time -- ", formatdate);

        // var sign = new md5().hex_md5("szwhkj56dt90gfpjskdw3p4qm" + formatdate);
        // log("unlogin sign value -- ", sign);

        // var logonType = sys.platform == sys.WECHAT_GAME ? 2 : 1;
        // return "time=" + formatdate + "&sign=" + sign + "&platformtype=" + logonType;
    }

    // 签名参数(userid)
    static urlUserIdSignParam() {
        var formatdate = ExternalFun.formatDateTime();
        log("unlogin sign time -- ", formatdate);

        var sign = new md5().hex_md5(GlobalUserItem.dwUserID + "szwhkj56dt90gfpjskdw3p4qm" + formatdate);
        log("unlogin sign value -- ", sign);
        // var logonType = sys.platform == sys.WECHAT_GAME ? 2 : 1;
        var logonType = 1;
        return "userid=" + GlobalUserItem.dwUserID + "&time=" + formatdate + "&sign=" + sign + "&platformtype=" + logonType;
    }

    static urlGameIdSignParam() {
        var formatdate = ExternalFun.formatDateTime();
        log("unlogin sign time -- ", formatdate);

        var sign = new md5().hex_md5(GlobalUserItem.dwGameID + "szwhkj56dt90gfpjskdw3p4qm" + formatdate);
        log("unlogin sign value -- ", sign);
        // var logonType = sys.platform == sys.WECHAT_GAME ? 2 : 1;
        var logonType =  1;
        return "gameid=" + GlobalUserItem.dwGameID + "&time=" + formatdate + "&sign=" + sign + sign + "&platformtype=" + logonType;
    }

    public static getBigFunLoginType() {
        var type = 0;
        if (LogonInfo.logonType == PublicDefine.PlatformID_PHONE) {
            type = 2;
        } else if (LogonInfo.logonType == PublicDefine.PlatformID_FB) {
            type = 3;
        } else if (LogonInfo.logonType == PublicDefine.PlatformID_VISITOR) {
            type = 1;
        } else if (LogonInfo.logonType == PublicDefine.PlatformID_GG) {
            type = 4;
        } else {
            type = 1
        }
        return type;
    }

    public static getIMEI() {
        //var key = GlobalUserItem.dwGameID+"_imei"
        //var key = "" + GlobalUserItem.dwGameID+GlobalUserItem.bigFunAppid+"_imei"
        var key = `${GlobalUserItem.dwGameID}_${GlobalUserItem.bigFunAppid}_imei`;
        var imeiKey = sys.localStorage.getItem(key)
        var imei = "";
        if (imeiKey) {
            imei = imeiKey;
        } else {
            //var sign = new md5().hex_md5(GlobalUserItem.dwGameID + "szwhkj56dt90gfpjskdw3p4qm");
            var signStr = `${GlobalUserItem.dwGameID}_${GlobalUserItem.bigFunAppid}_szwhkj56dt90gfpjskdw3p4qm`;
            var sign = new md5().hex_md5(signStr);
            imei = sign;
            sys.localStorage.setItem(key, sign);
        }
        return imei;
    }
    public static getNativeIMEI() {
        var imei = "";
        if (sys.isNative) {
            if (sys.platform == sys.Platform.ANDROID) {
                imei = `${GlobalUserItem.androidId}`;
            } else if (sys.platform == sys.Platform.IOS) {
                //imei = `${GlobalUserItem.androidId}_${GlobalUserItem.dwGameID}`;
            } else {
                imei = `${GlobalUserItem.androidId}_${GlobalUserItem.dwGameID}`;
            }
        }

        return imei;
    }

    public static getDeviceType() {
        var deviceType = -1;
        if (sys.platform == sys.Platform.ANDROID) {
            deviceType = 1;
        } else if (sys.platform == sys.Platform.IOS) {
            deviceType = 3;
        // } else if (sys.platform == sys.) {
        //     deviceType = 4;
        } else if (sys.platform == sys.Platform.MOBILE_BROWSER || sys.platform == sys.Platform.DESKTOP_BROWSER) {
            deviceType = 5;
        } else if (sys.platform == sys.Platform.WIN32) {
            deviceType = 0;
        }
        return deviceType;
    }

    public static getMinRoomByKindID(dwKindID) {
        //排除练习场
        var list = GlobalUserItem.getRoomListByKindID(dwKindID, false);
        if (list.length == 0) return null;
        var minLevel = list[0].wServerLevel, curInfo = list[0];
        for (var i = 1; i < list.length; i++) {
            var info = list[i];
            if (info.wServerType != PublicDefine.GAME_GENRE_EDUCATE) {
                if (minLevel > info.wServerLevel) {
                    minLevel = info.wServerLevel;
                    curInfo = info;
                }
            }
        }
        return curInfo;
    }
    public static getFitRoomInfo(dwKindID) {
        var list = GlobalUserItem.getRoomListByKindID(dwKindID, false);
        if (list.length == 0) return null;
        var lsitInfo = null;
        var go = GlobalUserItem.lUserScore;
        for (var i = 0; i < list.length; i++) {
            var info = list[i];
            if (info.wServerType != PublicDefine.GAME_GENRE_EDUCATE) {
                var szGameInfomation: string = info.szGameInfomation;
                var arr = szGameInfomation.split('-');
                var the0 = arr[0].trim();
                var the1 = arr[1].trim();
                if (go >= Number(the0)) {
                    if (Number(the1) == null) {
                        //无限
                        lsitInfo = info;
                        break;
                    } else {
                        //不是无限则要<最大值
                        if (go <= Number(the1)) {
                            lsitInfo = info;
                            break;
                        }
                    }
                }
            }
        }
        return lsitInfo;
    }
    public static getskkRoom(dwKindID) {
        var info = null;
        for (var i = 0; i < GlobalUserItem.listRoomInfo.length; i++) {
            if (GlobalUserItem.listRoomInfo[i].dwKindID == dwKindID) {
                if (GlobalUserItem.listRoomInfo[i].wServerType == PublicDefine.GAME_GENRE_EDUCATE) {
                    // list.push(GlobalUserItem.listRoomInfo[i]);
                    info = GlobalUserItem.listRoomInfo[i];
                    break;
                }
                //list.push(GlobalUserItem.listRoomInfo[i]);
            }
        }
        return info;
    }

    public static getRoomListByKindID(dwKindID, isAddPractice = true) {
        var list = [];
        for (var i = 0; i < GlobalUserItem.listRoomInfo.length; i++) {
            if (GlobalUserItem.listRoomInfo[i].dwKindID == dwKindID) {
                if (!isAddPractice) {
                    if (GlobalUserItem.listRoomInfo[i].wServerType != PublicDefine.GAME_GENRE_EDUCATE) {
                        list.push(GlobalUserItem.listRoomInfo[i]);
                    }
                } else {
                    list.push(GlobalUserItem.listRoomInfo[i]);
                }
                //list.push(GlobalUserItem.listRoomInfo[i]);
            }
        }
        list.sort((a: tagGamelevelOption, b: tagGamelevelOption) => {
            return a.lCellScore - b.lCellScore;
        });
        return list;
    }
    public static getMinRoomInfoByKindID(dwKindID, wLevel) {
        var info = null;
        for (var i = 0; i < GlobalUserItem.listRoomInfo.length; i++) {
            //if(GlobalUserItem.listRoomInfo[i].dwKindID == dwKindID){
            var curInfo = GlobalUserItem.listRoomInfo[i];
            if (wLevel == PublicDefine.Task_AllLevel) {
                if (curInfo.dwKindID == dwKindID && GlobalUserItem.listRoomInfo[i].wServerType != PublicDefine.GAME_GENRE_EDUCATE) {
                    info = GlobalUserItem.listRoomInfo[i];
                    break;
                }
            } else {
                if (curInfo.wServerType != PublicDefine.GAME_GENRE_EDUCATE && curInfo.dwKindID == dwKindID && wLevel == curInfo.wServerLevel) {
                    info = GlobalUserItem.listRoomInfo[i];
                    //list.push(GlobalUserItem.listRoomInfo[i]);
                    break;
                }
            }

        }
        return info;
    }

    public static isPractice(roomInfo) {
        var bP;
        if (roomInfo.dwKindID == PublicDefine.wKingID_CallBreak) {
            if (roomInfo.lEnterScore == 0) {
                bP = true;
            } else {
                bP = false;
            }
        } else {
            bP = roomInfo.wServerType == PublicDefine.GAME_GENRE_EDUCATE;
        }

        return bP;
    }


    // public wServerID:number;    //房间ID
    // public cbGameStatus:number; //当前场景
    // public cbTimeLeave:number;  //剩余时间
    // public wCount:number;       //记录数量

    public static hallGameRecord: hallGameRecord[] = [];

    //  time时间戳 --
    public static getSignature(times: number) {
        let timevalue = times;
        let timestr = "" + timevalue;
        let pstr = "" + GlobalUserItem.dwUserID;
        pstr = pstr + GlobalUserItem.szDynamicPass + timestr + "Y!,./#RGem^$ummY@9895Key";
        var md5clone = new md5();
        pstr = md5clone.hex_md5(pstr);

        return pstr
    }

    //Pay字符加密串
    public static getPaySignature(times: number) {
        let timevalue = times
        let timestr = "" + timevalue
        let pstr = "" + GlobalUserItem.dwUserID
        pstr = pstr + GlobalUserItem.szDynamicPass + timestr + "GRM!,./@2136^98.$3&3X";
        var md5clone = new md5();
        pstr = md5clone.hex_md5(pstr);

        return pstr
    }
}

//网站控制信息
export class SystemConfig {
    public static IsOpenMall: number = 0;						//是否开启商城
    public static IsPayBindSpread: number = 0;					//充值是否需要绑定推广人
    public static BindSpreadPresent: number = 0;				//绑定推广人后钻石奖励
    public static RankingListType: number = 0;					//排行榜类型(0 无  1 财富排行榜  2消耗排行榜  3财富和消耗 4 战绩  5 财富和战绩  6 消耗和战绩  7 全部)
    public static PayChannel: number = 0;						//充值渠道( 0-无，1-微信官方，2-支付宝官方，3-微信和支付宝官方)
    public static DiamondBuyPropCount: number = 0;				//钻石兑换道具比例
    public static RealNameAuthentPresent: number = 0;			//实名认证奖励
    public static EffectiveFriendGame: number = 0;				//充值是否需要绑定推广人
    public static IOSNotStorePaySwitch: number = 0;				//非appstore包是否开启第三方充值(1表示不开启)
    public static GoldBuyPropCount: number = 0;					//金币购买道具消耗数值
    public static EnjoinInsure: number = 0;						//0表示开启银行服务,1表示关闭
    public static TransferStauts: number = 0;					//0表示开启转账服务,1表示关闭
    public static MobileBattleRecordMask: number = 0;
    public static IsOpenGameSignIn: number = 0;					//是否开启每日签到
    public static IsOpenRedemptionCenter: number = 0;			//兑换中心开关 0标识开启，1标识关闭
    public static EnjoinSpread: number = 0;			            //推广开关 0标识开启，1标识关闭
    public static OpenUserMail: number = 0;                     // 邮件是否开启  0--开启， 1--关闭
    public static PayGoldRate: number = 0;                       //1元兑换金币数量
    public static OpenCustomSystem: number = 0;                  //客服开关    0--开启， 1--关闭 
    public static OpenWXAdvisory: number = 0;                    //微信开关    0--开启， 1--关闭
    public static OpenFirstPay: number = 0;                    //首充开关    0--开启， 1--关闭
    public static IsHasPay: boolean = false;                //是否充值过
}

//账号信息
//网站控制信息
//个人信息
export class LogonInfo {
    public static logonType: number = PublicDefine.LOGON_PLATFROM_NULL;						//登录方式
    public static logonAccount: string = "";						                            //登录账号
    public static logonPass: string = "";						                            //登录密码
    public static logonMachineID: string = "";						                        //登录机器
    public static checkCode: string = "";                                                    //验证码 登录成功验证用的
    public static logonNick: string = "";						                            //登录昵称
    public static logonGold: number = 0;						                                //登录金钱
    public static logonFaceID: number = 0;						                            //登录头像
    public static logonFaceUrl: string = "";						                            //头像地址
    public static sex: number = 0;						                                    //性别
    // public static firstRecharge: number = 0;//0已经或者不能首冲 1没首冲
    public static cbBindMobile: number = 0;//0已经绑定了 1没绑定可以绑定
    public static MemberOrder: number = 0;//vip等级

    public static clearLogonInfo() {
        LogonInfo.logonType = PublicDefine.LOGON_PLATFROM_NULL;
        LogonInfo.logonAccount = "";
        LogonInfo.logonPass = "";
        LogonInfo.logonMachineID = "";
        LogonInfo.checkCode = "";
        LogonInfo.logonNick = "";
        LogonInfo.logonGold = 0;
        LogonInfo.logonFaceID = 0;
        LogonInfo.logonFaceUrl = "";
        LogonInfo.sex = 0;
    }
}

//注册送金
export class RegisterRewards {
    public static ScoreCount: number = 0;						//正式注册赠送
    public static VisitorScore: number = 0;					    //游客账号赠送
    public static UpdateScore: number = 0;				        //升级赠送
    public static DiamondCount: number = 0;						//赠送钻石
}
export class DoubleAddConf {
    public static cbShow: number = 0;
    public static ConfigID: number = 0;
    public static PayAmount: number = 0;
    public static GiveAmount: number = 0;
    public static CashBack: number = 0;
}

export class WeekAddConf {
    public static cbEventStop: number = 0;
    public static ConfigID: number = 0;
    public static PayAmount: number = 0;
    public static OnceGetScore: number = 0;
    public static AllTimes: number = 0;
    public static cbJoin: number = 0;
    public static LeftTimes: number = 0;
    public static TodayGet: number = 0;
}

/*
 *                                                     __----~~~~~~~~~~~------___
 *                                    .  .   ~~//====......          __--~ ~~
 *                    -.            \_|//     |||\\  ~~~~~~::::... /~
 *                 ___-==_       _-~o~  \/    |||  \\            _/~~-
 *         __---~~~.==~||\=_    -_--~/_-~|-   |\\   \\        _/~
 *     _-~~     .=~    |  \\-_    '-~7  /-   /  ||    \      /
 *   .~       .~       |   \\ -_    /  /-   /   ||      \   /
 *  /  ____  /         |     \\ ~-_/  /|- _/   .||       \ /
 *  |~~    ~~|--~~~~--_ \     ~==-/   | \~--===~~        .\
 *           '         ~-|      /|    |-~\~~       __--~~
 *                       |-~~-_/ |    |   ~\_   _-~            /\
 *                            /  \     \__   \/~                \__
 *                        _--~ _/ | .-~~____--~-/                  ~~==.
 *                       ((->/~   '.|||' -_|    ~~-/ ,              . _||
 *                                  -_     ~\      ~~---l__i__i__i--~~_/
 *                                  _-~-__   ~)  \--______________--~~
 *                                //.-~~~-~_--~- |-------~~~~~~~~
 *                                       //.-~~~--\
 *                       ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
 * 
 *                               神兽保佑            永无BUG
 */
