
import { PublicDefine } from "../Model/PublicDefine";
import { GlobalUserItem, SystemConfig } from "../Model/GlobalUserItem";
import { MultiPlatform } from "../External/MultiPlatform";
import { ExternalFun } from "../External/ExternalFun";
import { KoEventConf } from "../Model/HallConst";
import SceneManager from "../Model/SceneManager";
import { UMEventMgr } from "../External/UMEventMgr";
import { GlobalTips } from "../External/GlobalTips";
import { GlobalLanText } from "../../Script/Lan/GlobalLanText";
import { director, log, sys } from "cc";
// const { ccclass, property } = _decorator;

export enum HttpMgrType {
    CorrectType = null,

    ErrorType1 = -1,
    ErrorType2 = -2,

    RetCode = 200,
}

//XMLHttpRequest的ReadyState值
export enum ReadyState {
    Uninitialized = 0,
    Open = 1,
    Sent = 2,
    Receiving = 3,
    Loaded = 4
}

export class HttpMgr {
    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    private static instance: HttpMgr = null;
    public static getInstance(): HttpMgr {
        if (null == this.instance) {
            this.instance = new HttpMgr();
        }

        return this.instance;
    }

    public createURL(url, data) {
        let _url = url;
        if (data) {
            let str = "&";
            for (let k in data) {
                if (str != "&") {
                    str += "&";
                }
                str += k + "=" + data[k];
            }
            _url += encodeURI(str);
            //_url += str;
        }
        return _url;
    }

    public getObjUrl(data) {
        if (data) {
            let str = "";
            for (let k in data) {
                if (str != "?") {
                    str += "&";
                }
                str += k + "=" + data[k];
            }
            //_url += encodeURI(str);
            return str;
        }
        return "";
    }

    public sendRequset_get_Sign(url: string, data, endSign: string, callback = null): XMLHttpRequest {
        var _url = this.createURL(url, data);
        if (endSign != null) {
            var sign: string = "";
            sign = "&" + endSign;
            _url += sign;
        }
        return this.getRequest(_url, callback);
    }

    public sendRequset_get(url: string, data, callback = null) {
        if (GlobalUserItem.szGameToken) {
            if (GlobalUserItem.szGameToken.length > 0) {
                data.GameUserToken = GlobalUserItem.szGameToken
            }
        }

        var _url = this.createURL(url, data);
        return this.getRequest(_url, callback);
    }

    public sendGetOptCode(account: string, callBack = null) {
        log("[sendGetOptCode] account", account)

        var urlHFirst = PublicDefine.MAIN_URL_HEAD + PublicDefine.getYzm
        // phoneNumbers=8790071998&prefix=91&machineId=21114B123E2121Eb71363CD1772125&type=101
        var mId = MultiPlatform.getInstance().getAndroidID();
        let oParam = "phoneNumbers=" + account + "&prefix=" + GlobalLanText.getStr("httpMgr_str11") + "&machineId=" + mId + "&type=101"
        this.sendRequest_fastGet(urlHFirst, oParam, (err, data) => {
            if (err != null) return
            log("[sendGetOptCode] data", data)
            if (data && data.data == "OK") {
                // ExternalFun.getToastLayer().showToast(2, data.msg);

                GlobalUserItem.TDOnEvent("login_mobile _OTP_receive", "LoginLayer")
                ExternalFun.getToastLayer().showToast(2, GlobalLanText.getStr("httpMgr_str1"));
            } else {
                if (data.data) {
                    ExternalFun.getToastLayer().showToast(2, data.data.msg);
                } else {
                    if (data.msg) {
                        ExternalFun.getToastLayer().showToast(2, data.msg);
                    }
                }

            }

            if (callBack) {
                callBack();
            }
        })
    }

    // 请求金币数
    public queryUserScoreInfo(callBack) {
        let ostime = Math.floor(new Date().getTime() / 1000);
        let url = PublicDefine.MAIN_URL_HEAD + "/lucyallmain/scoreInfo";
        let params = "userid=" + GlobalUserItem.dwUserID + "&time=" + ostime + "&signature=" + GlobalUserItem.getSignature(ostime);
        this.sendRequest_fastGet(url, params, (err, pInfo) => {
            if (!err && pInfo && pInfo.data) {
                let pData = pInfo.data;
                log("[queryUserScoreInfo] pData",pData)
                let score = Number(pData.score) || 0;
                callBack(true, score)
                return
            }
            callBack(false)
        })
    }

    // 请求支付
    public sendPayInfo(params: string, callback: Function = null) {
        let payurl = PublicDefine.MAIN_URL_HEAD + "/payment/mode/paymentInfo"
        this.sendRequest_fastGet(payurl, params, callback);
    }

    // 获取当天剩余时间（秒）
    public requestDayLeftTime(callback: Function = null) {
        let pUrl = PublicDefine.MAIN_URL_HEAD + "/lucyallmain/getServerTime"
        this.getRequest1(pUrl, callback);
    }

    // 请求公告和邮件
    public requestNotice(callback: Function = null) {
        let m_systemNotice: { noticelist: Array<any>, emaillist: Array<any> } = { noticelist: [], emaillist: [] }
        let pDate = new Date();
        let ostime: number = Math.floor(pDate.getTime() / 1000);
        let url = PublicDefine.MAIN_URL_HEAD + "/lucyallmain/rollList"
        let params = "userid=" + GlobalUserItem.dwUserID + "&time=" + ostime + "&signature=" + GlobalUserItem.getSignature(ostime)
        this.sendRequest_fastGet(url, params, (err, pInfo) => {
            if (err != null) return
            let pData = pInfo.data
            if (pData && pData.valid != null && pData.valid == true) {
                let noticelist = pData.notice;
                let emaillist = pData.email;
                // 公告
                if (noticelist && noticelist.length > 0) {
                    for (let i = 0; i < noticelist.length; i++) {
                        let item: { title: string, pop: number, scroll: number, content: string, date: string } = {
                            title: noticelist[i].startTitle,
                            pop: noticelist[i].pop,
                            scroll: noticelist[i].scroll,
                            content: noticelist[i].startContent,
                            date: noticelist[i].startDate,
                        };

                        m_systemNotice.noticelist.push(item)
                    }
                }
                // 邮件
                if (emaillist || emaillist.length > 0) {
                    for (let i = 0; i < emaillist.length; i++) {
                        let item: { idx: number, title: string, sender: string, content: string, createtime: string, status: number } = {
                            idx: emaillist[i].id,
                            title: emaillist[i].title,
                            sender: emaillist[i].sender,
                            content: emaillist[i].startContent,
                            createtime: emaillist[i].startDate,
                            status: emaillist[i].status
                        }
                        m_systemNotice.emaillist.push(item)
                    }
                }
                //
                if (callback) {
                    callback(true, m_systemNotice);
                }
            } else {
                ExternalFun.getToastLayer().showToast(2, pInfo.msg);
            }
        });
    }

    // 发送更改昵称
    public sendChangeNickName(nickName: string) {
        let headUrl = PublicDefine.MAIN_URL_HEAD + "/set/updateName";
        let params = "nickName=" + nickName + "&userId=" + GlobalUserItem.dwUserID;
        SceneManager.getInstance().showWaitLayer(10);
        HttpMgr.getInstance().sendRequest_fastGet(headUrl, params, (err, pInfo) => {
            SceneManager.getInstance().hideWaitLayer();
            if (!err && pInfo) {
                if (pInfo.msg == "SUCCESS") {
                    ExternalFun.getToastLayer().showToast(2, GlobalLanText.getStr("httpMgr_str2"));
                    // 存储新名字
                    let newName = pInfo.data;
                    GlobalUserItem.szNickName = newName;
                    // 通知更新昵称
                    ExternalFun.getEventCenter().emit("UPDATE_NICKNAME");
                } else {
                    ExternalFun.getToastLayer().showToast(2, GlobalLanText.getStr("httpMgr_str3"))
                }
            }
        })
    }

    // 发送更改头像
    public sendChangeHead(nHeadId: number) {
        let headUrl = PublicDefine.MAIN_URL_HEAD + "/set/updateFace";
        let params = "faceId=" + nHeadId + "&userId=" + GlobalUserItem.dwUserID;
        SceneManager.getInstance().showWaitLayer(10);
        HttpMgr.getInstance().sendRequest_fastGet(headUrl, params, (err, pInfo) => {
            SceneManager.getInstance().hideWaitLayer();
            if (!err && pInfo) {
                if (pInfo.msg == "SUCCESS") {
                    ExternalFun.getToastLayer().showToast(2, GlobalLanText.getStr("httpMgr_str2"));
                    // 存储新头像
                    let newFaceId = pInfo.data;
                    GlobalUserItem.wFaceID = newFaceId;
                    // 通知更新头像
                    ExternalFun.getEventCenter().emit("UPDATE_HEAD");
                } else {
                    ExternalFun.getToastLayer().showToast(2, GlobalLanText.getStr("httpMgr_str4"))
                }
            }
        })
    }

    // 请求验证码
    public getVerifyCode(params, callback) {
        let headUrl = PublicDefine.MAIN_URL_HEAD + "/sm/send";
        HttpMgr.getInstance().sendRequest_fastGet(headUrl, params, (err, pInfo) => {
            if (!err) {
                if (pInfo || pInfo.msg) {
                    if (pInfo.data == "OK") {
                        callback(true)
                        return;
                    } else {
                        callback(false, pInfo.msg)
                        return
                    }
                }
            }
            callback(false, "Send failed,Please check network!")
        })
    }

    // 请求商城信息
    public getShopInfo(callBack) {
        // 显示
        SceneManager.getInstance().showWaitLayer()
        // 获取 数据
        let appKey = MultiPlatform.getInstance().getAppKey_gust();
        let param = "appKey=" + appKey + "&userId=" + GlobalUserItem.dwUserID;
        let httphdUrl = PublicDefine.MAIN_URL_HEAD + "goods/bonus/list";
        HttpMgr.getInstance().sendRequest_fastGet(httphdUrl, param, (err, pInfo) => {
            SceneManager.getInstance().hideWaitLayer();
            if (callBack) {
                callBack(err, pInfo);
            }
        })
    }
	//检查商城cpf
	checkShopModifyInfo(callBack){
        SceneManager.getInstance().showWaitLayer(10);
        let params = []
        params.push("userId="+GlobalUserItem.dwUserID)
        params.push("goodsId=" + "")
        HttpMgr.getInstance().sendRequest_fastGet(GlobalUserItem.sPayDomain + "/pay/tp/isBindUserinfo", params.join("&"), (err, info)=>{
            SceneManager.getInstance().hideWaitLayer();
            if (callBack) {
                callBack(err, info);
            }
        })
	}
    // 请求游戏内拉起充值界面结果
    public getRoomInRechargeInfo(callBack) {
        // 显示
        SceneManager.getInstance().showWaitLayer()
        // 获取 数据
        let appKey = MultiPlatform.getInstance().getAppKey_gust();
        let param = "appKey=" + appKey + "&userId=" + GlobalUserItem.dwUserID;
        let httphdUrl = PublicDefine.MAIN_URL_HEAD + "active/firstRechargeAndDailyBankruptcyGiftKit";
        HttpMgr.getInstance().sendRequest_fastGet(httphdUrl, param, (err, pInfo) => {
            SceneManager.getInstance().hideWaitLayer();
            if (callBack) {
                callBack(err, pInfo);
            }
        })
    }

    public sendRequest_fastGet(url: string, data: string, callback = null) {
        log("[sendRequest_fastGet] url", url)

        // var _url = this.createURL(url, data);
        data = data.replace(/\s+/g, '%20')
        var _url = url + "?" + data

        // var _url = "https://m.lucktp.com/tp/lucyallmain/vsLogin?Mobile=&MachineID=8D330E3CFC82EF985E1E78F4F37A42D3&channelCode=GEMIN1_REVIEW&data=install_time(=)2023-02-28%2003:43:51.034(*)af_status(=)Organic(*)af_message(=)organic%20install(*)is_first_launch(=)false(*)gpsadid(=)(*)appsflyerUid(=)1677555828187-7877498879886075280&appKey=zhudi"
        return this.getRequest1(_url, callback);
    }

    public sendRequest_fastGet_webnet(url: string, data: string, callback = null) {
        log("[sendRequest_fastGet] url", url)

        // var _url = this.createURL(url, data);
        data = data.replace(/\s+/g, '%20')
        var _url = url + "?" + data

        // var _url = "https://m.lucktp.com/tp/lucyallmain/vsLogin?Mobile=&MachineID=8D330E3CFC82EF985E1E78F4F37A42D3&channelCode=GEMIN1_REVIEW&data=install_time(=)2023-02-28%2003:43:51.034(*)af_status(=)Organic(*)af_message(=)organic%20install(*)is_first_launch(=)false(*)gpsadid(=)(*)appsflyerUid(=)1677555828187-7877498879886075280&appKey=zhudi"
        return this.getRequest1(_url, callback);
    }

    gotoWebCharge(price, goodsType) {
        let reqUrl = GlobalUserItem.sPayDomain + "rout/payuPayment"

        if (PublicDefine.paysimulation) {
            reqUrl = GlobalUserItem.sPayDomain + PublicDefine.paysimulationaction;
        }

        let param = []
        param.push("userId=" + GlobalUserItem.dwUserID);
        param.push("goodsId=" + goodsType);
        param.push("key=" + GlobalUserItem.userInfoData.dynamicPass);
        param.push("price=" + price);
        param.push("appKey=" + MultiPlatform.getInstance().getAppKey_gust());
        param.push("deviceId=" + MultiPlatform.getInstance().getAndroidID());

        this.sendRequest_fastGet(reqUrl, param.join("&"), (err, info) => {
            if (!err && info) {
                if (info.msg == "SUCCESS") {
                    sys.openURL(info.data.succeedUrl)
                } else {
                    ExternalFun.getToastLayer().showToast(1.5, info.msg);
                }
            } else {
                log("[gotoWebCharge] req error")
            }
        })

    }

    // test function hide it
    private sendRequest_fastGet1(url, handler) {
        return this.getRequest1(url, handler)
    }

    // getIpsf(callback=null){
    //     var url = "http://pv.sohu.com/cityjson?ie=utf-8";
    //     this.getRequest(url,callback);
    // }
    private getRequest_webnet(url, handler): XMLHttpRequest {

        var xhr = new XMLHttpRequest();
        //xhr.timeout = 5000;
        log("[getRequest1]", url);

        xhr.open("GET", url, true);
        // xhr.setRequestHeader("Access-Control-Allow-Origin","*");
        // xhr.setRequestHeader("Content-Type", "application/json;charset=UTF-8");
        //xhr.setRequestHeader( 'Content-Type', 'application/x-www-form-urlencoded' );
        // xhr.setRequestHeader("Content-Type", "application/json");
        if (GlobalUserItem.szDynamicPass) {
            xhr.setRequestHeader("Authorization", GlobalUserItem.szDynamicPass)
            xhr.setRequestHeader("userId", GlobalUserItem.dwUserID + "");
        }

        // log("[xhr.getAllResponseHeaders()]", xhr.getAllResponseHeaders())
        xhr.responseType = "json"
        var self = this;
        xhr.onreadystatechange = function () {
            // log("[xhr.onreadystatechange] readyState", xhr.readyState)
            // log("[xhr.onreadystatechange] status", xhr.status)
            if (xhr.readyState == ReadyState.Loaded) {
                if ((xhr.status >= 200 && xhr.status < 400)) {

                    log(url);
                    log("HttpMgr getRequest1 onreadystatechange 200-400");
                    // log("[getRequest1] response " + xhr.response);
                    // try {
                    //var ret = JSON.parse(xhr.responseText);
                    //
                    if (handler) {
                        var tmpData = xhr.response;

                        // tmpData = JSON.parse(tmpData);
                        // let newData = tmpData.slice(1, tmpData.length-1)
                        // log("[tmpData]", tmpData)
                        var retData = tmpData;
                        if (typeof tmpData === "string") {
                            retData = JSON.parse(self.secretDecode(tmpData))
                        }
                        // log("[retData]", retData)

                        // handler(HttpMgrType.CorrectType, retData);
                        if (retData) {
                            if (retData.code == 192821) {
                                log("getRequest1 [msg]", retData.message);
                                self.exitToLogonLayer();
                                return
                            }
                            handler(HttpMgrType.CorrectType, retData);
                        } else {
                            ExternalFun.getToastLayer().showToast(2, GlobalLanText.getStr("httpMgr_str5"));
                            handler(HttpMgrType.ErrorType1);
                        }
                    }

                } else {
                    ExternalFun.getToastLayer().showToast(2, GlobalLanText.getStr("httpMgr_str5"));
                    if (handler) {
                        handler(HttpMgrType.ErrorType1);
                    }
                }
            }
        };

        // xhr.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");

        // xhr.withCredentials = true;
        xhr.onerror = function () {
            if (handler) {
                handler(HttpMgrType.ErrorType2, " ");
            }
        }

        xhr.send();
        return xhr;
    }
    private getRequest1(url, handler): XMLHttpRequest {

        var xhr = new XMLHttpRequest();
        //xhr.timeout = 5000;
        log("[getRequest1]", url);

        xhr.open("GET", url, true);
        // xhr.setRequestHeader("Access-Control-Allow-Origin","*");
        // xhr.setRequestHeader("Content-Type", "application/json;charset=UTF-8");
        //xhr.setRequestHeader( 'Content-Type', 'application/x-www-form-urlencoded' );
        // xhr.setRequestHeader("Content-Type", "application/json");
        if (GlobalUserItem.szDynamicPass) {
            xhr.setRequestHeader("Authorization", GlobalUserItem.szDynamicPass)
            xhr.setRequestHeader("userId", GlobalUserItem.dwUserID + "");
        }

        // log("[xhr.getAllResponseHeaders()]", xhr.getAllResponseHeaders())
        xhr.responseType = "json"
        var self = this;
        xhr.onreadystatechange = function () {
            // log("[xhr.onreadystatechange] readyState", xhr.readyState)
            // log("[xhr.onreadystatechange] status", xhr.status)
            if (xhr.readyState == ReadyState.Loaded) {
                if ((xhr.status >= 200 && xhr.status < 400)) {

                    log(url);
                    log("HttpMgr getRequest1 onreadystatechange 200-400");
                    // log("[getRequest1] response " + xhr.response);
                    // try {
                    //var ret = JSON.parse(xhr.responseText);
                    //
                    if (handler) {
                        var tmpData = xhr.response;

                        // tmpData = JSON.parse(tmpData);
                        // let newData = tmpData.slice(1, tmpData.length-1)
                        // log("[tmpData]", tmpData)
                        var retData = tmpData;
                        if (typeof tmpData === "string") {
                            retData = JSON.parse(self.secretDecode(tmpData))
                        }
                        // log("[retData]", retData)

                        // handler(HttpMgrType.CorrectType, retData);
                        if (retData) {
                            if (retData.code == 192821) {
                                log("getRequest1 [msg]", retData.message);
                                self.exitToLogonLayer();
                                return
                            }
                            handler(HttpMgrType.CorrectType, retData);
                        } else {
                            ExternalFun.getToastLayer().showToast(2, GlobalLanText.getStr("httpMgr_str5"));
                            handler(HttpMgrType.ErrorType1);
                        }
                    }

                } else {
                    ExternalFun.getToastLayer().showToast(2, GlobalLanText.getStr("httpMgr_str5"));
                    if (handler) {
                        handler(HttpMgrType.ErrorType1);
                    }
                }
            }
        };

        // xhr.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");

        // xhr.withCredentials = true;
        xhr.onerror = function () {
            if (handler) {
                handler(HttpMgrType.ErrorType2, " ");
            }
        }

        xhr.send();
        return xhr;
    }

    exitToLogonLayer() {
        GlobalUserItem.showPopLogonLb = []
        sys.localStorage.setItem("auto_logon" + MultiPlatform.getInstance().getAndroidID(), "0")
        sys.localStorage.setItem('LoginPhone' + MultiPlatform.getInstance().getAndroidID(), "");
        director.loadScene("LogonLayer");
        GlobalUserItem.resttData();
    }
    private getRequest(url, handler): XMLHttpRequest {


        var xhr = new XMLHttpRequest();
        //xhr.timeout = 5000;
        log("===================getRequest");

        log(url);

        xhr.open("GET", url, true);
        //xhr.setRequestHeader("Access-Control-Allow-Origin","*");
        //xhr.setRequestHeader("Content-Type", "application/json;charset=UTF-8");
        //xhr.setRequestHeader( 'Content-Type', 'application/x-www-form-urlencoded' );
        xhr.onreadystatechange = function () {
            if (xhr.readyState == ReadyState.Loaded) {

                if ((xhr.status >= 200 && xhr.status < 400)) {

                    log(url);
                    log("HttpMgr getRequest onreadystatechange 200-400");
                    //log("http res(" + xhr.responseText.length + "):" + xhr.responseText);
                    try {
                        //var ret = JSON.parse(xhr.responseText);
                        if (handler) {
                            handler(HttpMgrType.CorrectType, xhr.responseText);
                        }
                        /* code */
                    } catch (e) {
                        log("err:" + e);
                        //handler(e);
                    }
                    finally {

                    }

                } else {
                    if (handler) {
                        handler(HttpMgrType.ErrorType1);
                    }
                    //ExternalFun.getToastLayer().showToast(2,GlobalLanText.getStr("httpMgr_str6"));
                }
            }

        };
        xhr.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
        // xhr.withCredentials = true;
        xhr.onerror = function () {
            if (handler) {
                handler(HttpMgrType.ErrorType2, " ");
            }
        }
        xhr.send();
        return xhr;
    }

    //new secret
    private decodeStage1(data, mStr = ".") {
        let retStr = ""
        for (var i = 0; i < data.length; i++) {
            if (data[i] == mStr) {
                retStr = retStr + data[i]
            } else {
                let mf = (x) => {
                    var bmd = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"
                    let f = bmd.indexOf(x)
                    var r = ""
                    for (var j = 6; j >= 1; j--) {
                        let v1 = f % Math.pow(2, j) - f % Math.pow(2, j - 1)
                        if (v1 > 0) {
                            r = r + "1"
                        } else {
                            r = r + "0"
                        }
                    }
                    return r
                }
                if (data[i] != "=") {
                    retStr = retStr + mf(data[i])
                }
            }
        }
        return retStr
    }

    private decodeStage2(data) {
        var temp1 = ""
        var ret1 = ""
        let rtm = new RegExp(/\d\d\d?\d?\d?\d?\d?\d?/)
        for (var i = 0; i < data.length; i++) {
            temp1 = temp1 + data[i]
            if (rtm.test(temp1) && temp1.length == 8) {
                let mf1 = (x) => {
                    let c = 0
                    for (var j = 1; j <= 8; j++) {
                        if (x.slice(j - 1, j) == "1") {
                            c = c + Math.pow(2, 8 - j)
                        }
                    }
                    return String.fromCharCode(c)
                }
                ret1 = ret1 + mf1(temp1)
                temp1 = ""
            }
        }

        ret1 = decodeURIComponent(escape(ret1));
        return ret1
    }


    public secretDecode(data: string, eCode = "TeenPattizzzRummy") {
        if (data.length < 1) {
            log("[secretDecode] data length error")
            return ""
        }
        var dataLen = data.length
        var encryptionCode = this.secretEncode(eCode)
        // log("[data1]", data)
        // log("[dataLen]", dataLen)
        // log("[eLength]", encryptionCode.length)
        // log("[encryptionCode]", encryptionCode)
        if (encryptionCode.length > 0) {
            // log("[len]", dataLen - encryptionCode.length)
            data = data.slice(0, dataLen - encryptionCode.length)
        }
        // log("[data1]", data)

        data = data.split("").reverse().join("")
        // 去掉不匹配的字符
        data = data.replace(/[^ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=]/g, "")
        return this.decodeStage2(this.decodeStage1(data))
    }

    private encodeStage1(data, mStr = ".") {
        let retStr = ""
        for (var i = 0; i < data.length; i++) {
            if (data[i] == mStr) {
                retStr = retStr + data[i]
            } else {
                let mf = (x) => {
                    var b = x.charCodeAt()
                    var r = ""
                    // log("[x]", x)
                    // log("[b]", b)
                    for (let j = 8; j >= 1; j--) {
                        let v1 = b % Math.pow(2, j) - b % Math.pow(2, j - 1)
                        if (v1 > 0) {
                            r = r + "1"
                        } else {
                            r = r + "0"
                        }
                    }
                    // log("[r]", r)
                    return r
                }
                retStr = retStr + mf(data[i])
            }
        }
        return retStr
    }

    private encodeStage2(data) {
        var temp1 = ""
        var ret1 = ""
        let rtm = new RegExp(/\d\d\d?\d?\d?\d?/)
        for (var i = 0; i < data.length; i++) {
            temp1 = temp1 + data[i]
            if (rtm.test(temp1) && temp1.length >= 6) {
                let mf1 = (x) => {
                    var b = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"
                    let c = 0
                    for (var m = 1; m <= 6; m++) {
                        // let retm = c + x:sub(m,m)
                        if (x.slice(m - 1, m) == "1") {
                            c = c + Math.pow(2, 6 - m)
                        }
                    }

                    // log("[getc]", c)
                    var retN = b.slice(c, c + 1)
                    // log("[retN]", retN)
                    return retN
                }
                ret1 = ret1 + mf1(temp1)
                temp1 = ""
            }
        }

        return ret1
    }

    private secretEncode(data: string) {
        let r1 = this.encodeStage1(data) + "0000"
        let r2 = this.encodeStage2(r1)
        let eArr = ["", "==", "="]
        return r2 + eArr[data.length % 3]
    }

    public sendRequset_post(url: string, data, callback = null) {
        // var _url = this.createURL(url, data);
        return this.postUrl(url, data, callback);
    }
    public sendUrl(url: string, callback = null) {
        return this.getRequest(url, callback);
    }

    public Http_postURL(url, token, body, callback) {
        // let xhr = loader.getXMLHttpRequest();
        let xhr = new XMLHttpRequest()

        var sendBody = "";
        if (body) {
            var str = "";
            str = "?";
            for (let k in body) {
                if (str != "?") {
                    str += "&";
                }
                str += k + "=" + body[k];
            }
            sendBody = str;
            sendBody = sendBody.substring(1, str.length);
        }
        xhr.open('POST', url, true);
        xhr.setRequestHeader("GameUserToken", token);
        //xhr.setRequestHeader("Access-Control-Allow-Origin","*");
        xhr.onreadystatechange = function () {
            if (xhr.readyState == ReadyState.Loaded) {
                if (xhr.status == 200) {
                    log("HttpMgr Http_postURL onreadystatechange 200");
                    log(xhr.response);
                    callback(xhr.response);
                }
                else {
                    log("HttpMgr Http_postURL onreadystatechange not 200");
                    //callback( "HTTP请求错误！错误码："+xhr.status );
                }
            }
            else {
                //callback();
            }
        }
        xhr.send(sendBody);
    }

    public postUrl(url, data, callback = null) {
        let xhr = new XMLHttpRequest();
        log("[postUrl]", url);
        log("//////////////////////////");
        xhr.open('POST', url, true);
        // xhr.setRequestHeader("Content-Type", "application/json;charset=UTF-8");
        xhr.setRequestHeader("Content-Type", "application/json");
        xhr.onreadystatechange = function () {
            if (xhr.readyState == ReadyState.Loaded) {
                if (xhr.status == 200) {
                    log("HttpMgr postUrl onreadystatechange 200");
                    log(xhr.response);
                    if (callback) {
                        log("HttpMgr postUrl onreadystatechange callback");

                        callback(xhr.response);
                    }
                }
                else {
                    //callback( "HTTP请求错误！错误码："+xhr.status );
                }
            }
            else {
                //callback();
            }
        }

        xhr.send(JSON.stringify(data));
        // xhr.send(data);
    }


    /////////////////////////post event////////////////////////////
    warning_report_post(channelVersionCode, lResultCode, szDescribeString) {
        // var url = "https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=afc9c603-7219-463f-b388-54c46cba952f";
        // var data = {
        //     "msgtype": "text",
        //     "text": {
        //         "content": `errcode:${lResultCode}, errmsg:${szDescribeString} (${channelVersionCode})`,
        //     }
        // };
        // HttpMgr.getInstance().postUrl(url, data);
    }
    /////////////////////////////////////////////////////////






    /////////////////////////////////////////////////////sendUrl//////////////////////////////////////////////
    // getRechargeUrl(callback = null) {
    //     var url = PublicDefine.bigFuncWeburl;
    //     var action = Object.create(null);
    //     var instance = HttpMgr.getInstance();
    //     action.action = "recharge";
    //     action.channelCode = GlobalUserItem.channelCode;
    //     var timestamp = new Date().getTime();
    //     action.timestamp = "" + timestamp;
    //     action.GameUserToken = GlobalUserItem.szGameToken
    //     action.appId = GlobalUserItem.bigFunAppid;
    //     var tt = Object.create(null);
    //     tt.action = action.action;
    //     tt.channelCode = GlobalUserItem.channelCode;
    //     tt.timestamp = action.timestamp;
    //     var sign = ExternalFun.getBigfunSin(tt);
    //     action.sign = sign;


    //     instance.sendRequset_get(url, action, (err, data) => {
    //         var responseJson = JSON.parse(data);
    //         if (!responseJson.code) {
    //             // log("onGetWebUrl:");
    //             log(responseJson.data.URL);

    //             //this.webview.url = responseJson;
    //             if (callback) {
    //                 callback(responseJson.data.URL);
    //             }

    //         }
    //     });
    // }
    // getOldUserSign(operid, callback) {
    //     var url = PublicDefine.bigFuncWeburl;
    //     var action = Object.create(null);
    //     action.action = "olduserback3days";
    //     action.userid = GlobalUserItem.dwUserID;
    //     action.operid = operid;
    //     action.appId = GlobalUserItem.bigFunAppid;

    //     var tt = Object.create(null);
    //     tt.action = action.action;
    //     tt.userid = action.userid;
    //     tt.operid = action.operid;
    //     tt.appId = action.appId;
    //     var sign = ExternalFun.getBigfunSin(tt);
    //     action.sign = sign;
    //     HttpMgr.getInstance().sendRequset_get(url, action, function (err, req) {
    //         if (err != null) return;
    //         var responseJson = JSON.parse(req);
    //         log("getCashoutNum:");
    //         var data = responseJson.data;
    //         log(responseJson.data);
    //         if (operid == 0) {
    //             callback(responseJson.code, data.data[0]);
    //         } else {
    //             callback(responseJson.code, data.data);
    //         }
    //     }.bind(this));
    // }

    // public pushGuiYinInfo(channel, callback) {
    //     var url = PublicDefine.bigFuncWeburl;
    //     var action = Object.create(null);
    //     var instance = HttpMgr.getInstance();
    //     action.action = "setuseradjustinfo";
    //     action.channel = GlobalUserItem.channelVersionCode;
    //     var localnetwork = sys.localStorage.getItem('network') || "";
    //     action.network = localnetwork;
    //     var campaign = sys.localStorage.getItem('campaign') || "";
    //     action.campaign = campaign;
    //     action.userid = GlobalUserItem.dwUserID;

    //     action.oldchannelCode = GlobalUserItem.channelVersionCode;
    //     action.newchannelCode = channel;

    //     HttpMgr.getInstance().sendRequset_get(url, action, function (err, req) {
    //         if (err != null) return;
    //         var responseJson = JSON.parse(req);
    //         log("pushGuiYinInfo:");
    //         if (!responseJson.code) {
    //             // log(responseJson.data);
    //             if (callback) {
    //                 try {
    //                     var conf = JSON.parse(responseJson.data.config);
    //                     callback(null, conf);
    //                 } catch (e) {
    //                     callback(-1, null);
    //                 }
    //             }
    //         } else {
    //             callback(-1, null);
    //         }
    //     }.bind(this));
    // }

    // public sendGuiYin(info, callback) {
    //     // info = `{"code":"0","msg": GlobalLanText.getStr("httpMgr_str10"),"data":{"serviceurl":"","shareurl":"https://r.xiaoxiangwan.com/h69QdQ","operation":"{\"openaddcash\":1,\"openwithdrawal\":1,\"bOpenPractice\":1,\"bGGcheck\":0,\"bUsePaySDK\":1}","channelCode":"rummygroup_zt_ga"}}`;
    //     var url = PublicDefine.bigFuncWeburl;
    //     var action = Object.create(null);
    //     var instance = HttpMgr.getInstance();
    //     action.action = "clienttest";
    //     action.info = info;
    //     action.loadingTime = "";
    //     action.getDataTime = "";
    //     action.appId = GlobalUserItem.bigFunAppid;
    //     if (sys.isNative) {
    //         if (sys.os == sys.OS_IOS) {
    //             action.imei = GlobalUserItem.getNativeIMEI();//唯一设备符
    //         } else if (sys.os == sys.OS_ANDROID) {
    //             action.imei = GlobalUserItem.getNativeIMEI();//唯一设备符
    //         } else {
    //             action.imei = GlobalUserItem.getIMEI();
    //         }
    //     } else {
    //         action.imei = GlobalUserItem.getIMEI();
    //     }
    //     instance.sendRequset_get(url, action, function (err, ret) {
    //         log("err:" + err);
    //         log("ret:" + ret);
    //     }.bind(this));
    // }
    // public getShopHallConfig(callback) {
    //     var url = PublicDefine.bigFuncWeburl;
    //     var action = Object.create(null);
    //     action.action = "getrechargeconfig";
    //     action.appId = GlobalUserItem.bigFunAppid;
    //     action.channelCode = GlobalUserItem.channelCode;
    //     // action.appId = GlobalUserItem.bigFunAppid;
    //     // action.ip = GlobalUserItem.szIpAdress;
    //     var tt = Object.create(null);
    //     tt.action = action.action;
    //     tt.channelCode = action.channelCode;
    //     var sign = ExternalFun.getBigfunSin(tt);
    //     action.sign = sign;
    //     HttpMgr.getInstance().sendRequset_get(url, action, function (err, req) {
    //         var self = this;


    //         if (err != null) return;
    //         var responseJson = JSON.parse(req);
    //         log("getShopHallConfig:");
    //         if (!responseJson.code) {
    //             log(responseJson.data);
    //             //this.webview.url = responseJson;
    //             if (callback) {
    //                 try {
    //                     var conf = responseJson.data.config;
    //                     callback(null, conf);
    //                 } catch (e) {
    //                     callback(-1, null);
    //                 }
    //             }
    //         } else {
    //             //log(responseJson.msg);
    //             callback(-1, null);
    //         }
    //     }.bind(this));

    // }

    // public sendGYRegister(callback) {
    //     var getGuinyID = MultiPlatform.getInstance().getGuinyID();
    //     var url = PublicDefine.bigFuncWeburl;
    //     var action = Object.create(null);
    //     action.action = "registedeviceattribut";
    //     action.attributname = GlobalUserItem.gyType;
    //     action.channelcode = GlobalUserItem.channelVersionCode;
    //     action.devicecode = GlobalUserItem.aaid;
    //     // action.devicecode = "9e62fb8b-37c0-4a19-9dd8-45e1cdb44fd9";
    //     // getGuinyID = "korummydomain-i05lr";
    //     action.apppacketid = getGuinyID;
    //     action.registeevent = "";
    //     action.appId = GlobalUserItem.bigFunAppid;
    //     HttpMgr.getInstance().sendRequset_get(url, action, function (err, req) {
    //         if (err != null) return;
    //         var responseJson = JSON.parse(req);
    //         log("getShopHallConfig:");
    //         if (!responseJson.code) {
    //             log(responseJson.data);
    //             //this.webview.url = responseJson;
    //             if (callback) {
    //                 try {
    //                     var attributedeviceid = responseJson.data.attributedeviceid;
    //                     callback(null, attributedeviceid);
    //                 } catch (e) {
    //                     callback(-1, null);
    //                 }
    //             }
    //         } else {
    //             //log(responseJson.msg);
    //             callback(-1, null);
    //         }
    //     }.bind(this));
    // }
    // public sendGYRegister2(callback) {
    //     var tdID = MultiPlatform.getInstance().getTDID();
    //     var url = PublicDefine.bigFuncWeburl;
    //     var action = Object.create(null);
    //     action.action = "registedeviceattribut";
    //     action.attributname = GlobalUserItem.TDType;
    //     action.channelcode = GlobalUserItem.channelVersionCode;
    //     action.devicecode = GlobalUserItem.aaid;

    //     // action.devicecode = "9e62fb8b-37c0-4a19-9dd8-45e1cdb44fd9";
    //     // getGuinyID = "korummydomain-i05lr";
    //     action.apppacketid = tdID;
    //     action.registeevent = "";
    //     action.appId = GlobalUserItem.bigFunAppid;
    //     log("sendGYRegister2");

    //     HttpMgr.getInstance().sendRequset_get(url, action, function (err, req) {
    //         if (err != null) return;
    //         var responseJson = JSON.parse(req);
    //         log("sendGYRegister2:");
    //         if (!responseJson.code) {
    //             log(responseJson.data);
    //             //this.webview.url = responseJson;
    //             if (callback) {
    //                 try {
    //                     var attributedeviceid = responseJson.data.attributedeviceid;
    //                     callback(null, attributedeviceid);
    //                 } catch (e) {
    //                     callback(-1, null);
    //                 }
    //             }
    //         } else {
    //             //log(responseJson.msg);
    //             callback(-1, null);
    //         }
    //     }.bind(this));
    // }


    // public getNativeSwitch(callback) {
    //     var url = PublicDefine.bigFuncWeburl;
    //     var action = Object.create(null);
    //     var instance = HttpMgr.getInstance();
    //     action.action = "getnativeswitchshow";
    //     action.GameUserToken = GlobalUserItem.szGameToken;
    //     action.channelcode = GlobalUserItem.channelVersionCode;
    //     var tt = Object.create(null);
    //     tt.action = action.action;
    //     tt.channelCode = action.channelCode;
    //     var sign = ExternalFun.getBigfunSin(tt);
    //     action.sign = sign;
    //     instance.sendRequset_get(url, action, function (err, ret) {
    //         if (err != null) return;
    //         log("sendChangeChannel:");
    //         var responseJson = JSON.parse(ret);
    //         if (!responseJson.code) {
    //             log(responseJson.data);
    //             if (callback) {
    //                 try {
    //                     // var conf = JSON.parse(responseJson.data.config);
    //                     callback(null, responseJson.data);
    //                 } catch (e) {
    //                     callback(-1, null);
    //                 }
    //             }
    //         } else {
    //             callback(-1, null);
    //         }
    //     }.bind(this));
    // }
    // public getServerRechargeEvent(eventId:string,num:number,currency:string = "INR",environment = "production",callback){
    //     //production sandbox
    //     var app_token = MultiPlatform.getInstance().getGuinyID();
    //     log("app_token",app_token);
    //     // app_token = "jm0ojf4ych6o";
    //     var action = Object.create(null);
    //     action.app_token = app_token;
    //     action.s2s = 1;
    //     action.event_token = eventId;
    //     // action.adid = GlobalUserItem.aaid;
    //     action.gps_adid = GlobalUserItem.aaid;
    //     // https://s2s.adjust.com/event?app_token=jm0ojf4ych6o&s2s=1&event_token=hx4tek&gps_adid=91c37892-84ab-486f-82c9-1dabd4621dac&revenue=60&currency=INR&environment=production
    //     // action.adid = "ea4129c4fddabb600dcd6e49f58bc393";
    //     action.revenue = num;
    //     action.currency = currency;
    //     action.environment = environment;
    //     action.created_at = new Date().getTime();
    //     var sendurl = HttpMgr.getInstance().createURL("https://s2s.adjust.com/event",action);
    //     log("getAdjServerRechargeEvent:",sendurl);
    //     return sendurl;
    // }

    //双倍充值标志和配置
    // public getDoubleAddConf(callback) {
    //     var url = PublicDefine.bigFuncWeburl;
    //     var action = Object.create(null);
    //     action.action = "getoncepaygiveconfig";
    //     action.GameUserToken = GlobalUserItem.szGameToken;
    //     // action.channelCode = GlobalUserItem.channelCode;
    //     action.appId = GlobalUserItem.bigFunAppid;
    //     action.channelCode = GlobalUserItem.channelCode;
    //     action.GameUserToken = GlobalUserItem.szGameToken
    //     var tt = Object.create(null);
    //     tt.action = action.action;
    //     tt.appId = action.appId;
    //     var sign = ExternalFun.getBigfunSin(tt);
    //     action.sign = sign;

    //     HttpMgr.getInstance().sendRequset_get(url, action, function (err, req) {
    //         if (err != null) return;
    //         var responseJson = JSON.parse(req);
    //         log("getShopHallConfig:");
    //         if (!responseJson.code) {
    //             log(responseJson.data);
    //             //this.webview.url = responseJson;
    //             if (callback) {
    //                 try {
    //                     var data = responseJson.data.data;
    //                     callback(null, data[0]);
    //                 } catch (e) {
    //                     callback(-1, null);
    //                 }
    //             }
    //         } else {
    //             callback(-1, null);
    //         }
    //     }.bind(this));
    // }

    //////////////////////周卡////////////////////
    // getWeekAddConfig(callback) {
    //     var url = PublicDefine.bigFuncWeburl;
    //     var action = Object.create(null);
    //     action.action = "geteverydaypaygiveconfig";
    //     action.GameUserToken = GlobalUserItem.szGameToken;
    //     action.appId = GlobalUserItem.bigFunAppid;
    //     var tt = Object.create(null);
    //     tt.action = action.action;
    //     tt.appId = action.appId;
    //     var sign = ExternalFun.getBigfunSin(tt);
    //     action.sign = sign;
    //     HttpMgr.getInstance().sendRequset_get(url, action, function (err, req) {
    //         if (err != null) return;
    //         var responseJson = JSON.parse(req);
    //         log("getWeekAddConfig:");
    //         if (!responseJson.code) {
    //             log(responseJson.data);
    //             //this.webview.url = responseJson;
    //             if (callback) {
    //                 try {
    //                     var data = responseJson.data.data;
    //                     callback(null, data[0]);
    //                 } catch (e) {
    //                     callback(-1, null);
    //                 }
    //             }
    //         } else {
    //             callback(-1, null);
    //         }
    //     }.bind(this));
    // }
    // public getWeekReward(callback) {
    //     var url = PublicDefine.bigFuncWeburl;
    //     var action = Object.create(null);
    //     action.action = "geteverydaypaygive";
    //     action.GameUserToken = GlobalUserItem.szGameToken;
    //     action.appId = GlobalUserItem.bigFunAppid;
    //     var tt = Object.create(null);
    //     tt.action = action.action;
    //     tt.appId = action.appId;
    //     var sign = ExternalFun.getBigfunSin(tt);
    //     action.sign = sign;
    //     HttpMgr.getInstance().sendRequset_get(url, action, function (err, req) {
    //         if (err != null) return;
    //         var responseJson = JSON.parse(req);
    //         log("getWeekReward:");
    //         if (!responseJson.code) {
    //             log(responseJson.data);
    //             if (callback) {
    //                 try {
    //                     var data = responseJson.data.data;
    //                     callback(null, data);
    //                 } catch (e) {
    //                     callback(-1, null);
    //                 }
    //             }
    //         } else {
    //             callback(-1, null);
    //         }
    //     }.bind(this));
    // }

    ////////////////////////////////////////////////
    // getWeekVipTag(callback) {
    //     var url = PublicDefine.bigFuncWeburl;
    //     var action = Object.create(null);
    //     action.action = "getusermemberorder";
    //     // action.GameUserToken = GlobalUserItem.szGameToken;
    //     action.userid = GlobalUserItem.dwUserID;
    //     action.appId = GlobalUserItem.bigFunAppid;
    //     action.channelcode = GlobalUserItem.channelCode;
    //     var tt = Object.create(null);
    //     tt.action = action.action;
    //     tt.appId = action.appId;
    //     var sign = ExternalFun.getBigfunSin(tt);
    //     action.sign = sign;
    //     HttpMgr.getInstance().sendRequset_get(url, action, function (err, req) {
    //         if (err != null) return;
    //         var responseJson = JSON.parse(req);
    //         log("getWeekVipTag:");
    //         var data = responseJson.data;
    //         log(responseJson.data);
    //         callback(responseJson.code, data);
    //         // if(!responseJson.code){
    //         //     log(responseJson.data);
    //         //     if(callback){
    //         //         try{
    //         //             var data = responseJson.data.data;
    //         //             callback(null,data);
    //         //         }catch(e){
    //         //             callback(-1,null);
    //         //         }
    //         //     }
    //         // }else{
    //         //     callback(-1,null);
    //         // }
    //     }.bind(this));
    // }

    // getWeekVipConf(callback) {
    //     var url = PublicDefine.bigFuncWeburl;
    //     var action = Object.create(null);
    //     action.action = "getbuyvipconfig";
    //     // action.GameUserToken = GlobalUserItem.szGameToken;
    //     action.appId = GlobalUserItem.bigFunAppid;
    //     action.token = GlobalUserItem.szGameToken
    //     action.channelcode = GlobalUserItem.channelCode;
    //     var tt = Object.create(null);
    //     tt.action = action.action;
    //     tt.appId = action.appId;
    //     var sign = ExternalFun.getBigfunSin(tt);
    //     action.sign = sign;
    //     HttpMgr.getInstance().sendRequset_get(url, action, function (err, req) {
    //         if (err != null) return;
    //         var responseJson = JSON.parse(req);
    //         log("getWeekVipConf:");
    //         var data = responseJson.data.list;
    //         log(responseJson.data);
    //         callback(responseJson.code, data);
    //         // if(!responseJson.code){
    //         //     log(responseJson.data);
    //         //     if(callback){
    //         //         try{
    //         //             var list = responseJson.data.list;
    //         //             callback(null,list);
    //         //         }catch(e){
    //         //             callback(-1,null);
    //         //         }
    //         //     }
    //         // }else{
    //         //     callback(-1,null);
    //         // }
    //     }.bind(this));
    // }
    // getWeekVipState(callback) {
    //     var url = PublicDefine.bigFuncWeburl;
    //     var action = Object.create(null);
    //     action.action = "getvipgetprogress";
    //     action.userid = GlobalUserItem.dwUserID;
    //     action.appId = GlobalUserItem.bigFunAppid;
    //     action.channelcode = GlobalUserItem.channelCode;
    //     var tt = Object.create(null);
    //     tt.action = action.action;
    //     tt.appId = action.appId;
    //     var sign = ExternalFun.getBigfunSin(tt);
    //     action.sign = sign;
    //     HttpMgr.getInstance().sendRequset_get(url, action, function (err, req) {
    //         if (err != null) return;
    //         var responseJson = JSON.parse(req);
    //         log("getWeekVipState:");
    //         var data = responseJson.data.data;
    //         log(responseJson.data);
    //         callback(responseJson.code, data[0]);
    //         // if(!responseJson.code){
    //         //     log(responseJson.data);
    //         //     if(callback){
    //         //         try{
    //         //             var data = responseJson.data.data;
    //         //             callback(null,data[0]);
    //         //         }catch(e){
    //         //             callback(-1,null);
    //         //         }
    //         //     }
    //         // }else{
    //         //     callback(-1,null);
    //         // }
    //     }.bind(this));
    // }

    // getWeekVipReward(callback) {
    //     var url = PublicDefine.bigFuncWeburl;
    //     var action = Object.create(null);
    //     action.action = "donevipgetscore";
    //     action.userid = GlobalUserItem.dwUserID;
    //     action.appId = GlobalUserItem.bigFunAppid;
    //     action.channelcode = GlobalUserItem.channelCode;
    //     var tt = Object.create(null);
    //     tt.action = action.action;
    //     tt.appId = action.appId;
    //     var sign = ExternalFun.getBigfunSin(tt);
    //     action.sign = sign;
    //     HttpMgr.getInstance().sendRequset_get(url, action, function (err, req) {
    //         if (err != null) return;
    //         var responseJson = JSON.parse(req);
    //         log("getWeekVipReward:");
    //         var data = responseJson.data.data;
    //         log(responseJson.data);
    //         callback(responseJson.code, data);
    //         // if(!responseJson.code){
    //         //     log(responseJson.data);
    //         //     if(callback){
    //         //         try{
    //         //             var data = responseJson.data.data;
    //         //             callback(null,data);
    //         //         }catch(e){
    //         //             callback(-1,null);
    //         //         }
    //         //     }
    //         // }else{
    //         //     callback(-1,null);
    //         // }
    //     }.bind(this));
    // }
    // get7DaysSignConfig(callback) {
    //     var url = PublicDefine.bigFuncWeburl;
    //     var action = Object.create(null);
    //     action.action = "getSingin7daysconfig";
    //     action.appId = GlobalUserItem.bigFunAppid;
    //     action.channelcode = GlobalUserItem.channelCode;
    //     var tt = Object.create(null);
    //     tt.action = action.action;
    //     tt.appId = action.appId;
    //     var sign = ExternalFun.getBigfunSin(tt);
    //     action.sign = sign;
    //     HttpMgr.getInstance().sendRequset_get(url, action, function (err, req) {
    //         if (err != null) return;
    //         var responseJson = JSON.parse(req);
    //         log("get7DaysSignConfig:");
    //         var data = responseJson.data.list;
    //         log(responseJson.data);
    //         callback(responseJson.code, data);
    //         // if(!responseJson.code){
    //         //     log(responseJson.data);
    //         //     if(callback){
    //         //         try{
    //         //             var list = responseJson.data.list;
    //         //             callback(null,list);
    //         //         }catch(e){
    //         //             callback(-1,null);
    //         //         }
    //         //     }
    //         // }else{
    //         //     callback(-1,null);
    //         // }
    //     }.bind(this));
    // }
    // get7DaysSignState(callback) {
    //     var url = PublicDefine.bigFuncWeburl;
    //     var action = Object.create(null);
    //     action.action = "getSingin7daysprogress";
    //     action.userid = GlobalUserItem.dwUserID;
    //     action.appId = GlobalUserItem.bigFunAppid;
    //     action.channelcode = GlobalUserItem.channelCode;
    //     var tt = Object.create(null);
    //     tt.action = action.action;
    //     tt.appId = action.appId;
    //     var sign = ExternalFun.getBigfunSin(tt);
    //     action.sign = sign;
    //     HttpMgr.getInstance().sendRequset_get(url, action, function (err, req) {
    //         if (err != null) return;
    //         var responseJson = JSON.parse(req);
    //         log("get7DaysSignState:");
    //         var data = responseJson.data.data;
    //         log(responseJson.data);
    //         callback(responseJson.code, data[0]);

    //         // if(!responseJson.code){
    //         //     log(responseJson.data);
    //         //     if(callback){
    //         //         try{
    //         //             var data = responseJson.data.data;
    //         //             callback(null,data[0]);
    //         //         }catch(e){
    //         //             callback(-1,null);
    //         //         }
    //         //     }
    //         // }else{
    //         //     callback(-1,null);
    //         // }
    //     }.bind(this));
    // }
    // get7DaysSignReward(callback) {
    //     var url = PublicDefine.bigFuncWeburl;
    //     var action = Object.create(null);
    //     action.action = "doneSingin7daysresult";
    //     action.userid = GlobalUserItem.dwUserID;
    //     action.appId = GlobalUserItem.bigFunAppid;
    //     action.channelcode = GlobalUserItem.channelCode;
    //     var tt = Object.create(null);
    //     tt.action = action.action;
    //     tt.appId = action.appId;
    //     var sign = ExternalFun.getBigfunSin(tt);
    //     action.sign = sign;
    //     HttpMgr.getInstance().sendRequset_get(url, action, function (err, req) {
    //         if (err != null) return;
    //         var responseJson = JSON.parse(req);
    //         log("get7DaysSignReward:");
    //         var data = responseJson.data.data;
    //         log(responseJson.data);
    //         callback(responseJson.code, data);
    //         // if(!responseJson.code){

    //         //     if(callback){
    //         //         try{


    //         //         }catch(e){
    //         //             callback(-1,data);
    //         //         }
    //         //     }
    //         // }else{
    //         //     callback(-1,null);
    //         // }
    //     }.bind(this));
    // }

    //////////////////////////////////////////////////////////////////////////////////////////////////////////

    //////getcashout///
    // getCashoutNum(callback) {
    //     var url = PublicDefine.bigFuncWeburl;
    //     var action = Object.create(null);
    //     action.action = "querycashback";
    //     action.GameUserToken = GlobalUserItem.szGameToken;
    //     HttpMgr.getInstance().sendRequset_get(url, action, function (err, req) {
    //         if (err != null) return;
    //         var responseJson = JSON.parse(req);
    //         log("getCashoutNum:");
    //         var data = responseJson.data;
    //         log(responseJson.data);
    //         callback(responseJson.code, data);
    //     }.bind(this));
    // }

    // getCashback(callback) {
    //     var url = PublicDefine.bigFuncWeburl;
    //     var action = Object.create(null);
    //     action.action = "getcashback";
    //     action.GameUserToken = GlobalUserItem.szGameToken;
    //     HttpMgr.getInstance().sendRequset_get(url, action, function (err, req) {
    //         if (err != null) return;
    //         var responseJson = JSON.parse(req);
    //         log("getCashback:");
    //         var data = responseJson.data;
    //         log(responseJson.data);
    //         callback(responseJson.code, data);
    //     }.bind(this));
    // }
    ///////////////////
    // update (dt) {}

    public getShopConfigAction(curItemInfo, _phone = "", _email = "", _name = "", _payType = "") {
        var action = Object.create(null);
        action.action = "recharge_byid_v2";
        action.GameUserToken = GlobalUserItem.szGameToken;
        action.channelCode = GlobalUserItem.channelCode;
        action.amount = curItemInfo.price;
        action.amountId = curItemInfo.id != null ? curItemInfo.id : 0;
        action.mobile = _phone;
        action.email = _email;
        action.paymentid = _payType;

        action.accountOwner = _name;

        var timestamp = new Date().getTime();
        action.timestamp = "" + timestamp;
        action.appId = GlobalUserItem.bigFunAppid;
        var tt = Object.create(null);
        tt.action = action.action;
        tt.channelCode = GlobalUserItem.channelCode;
        tt.amount = action.amount;
        tt.amountId = action.amountId;
        tt.commodityId = action.commodityId;
        tt.timestamp = action.timestamp;
        var sign = ExternalFun.getBigfunSin(tt);
        action.sign = sign;
        // action.attributedeviceid = GlobalUserItem.attributedeviceid;
        action.attributedeviceidlist = GlobalUserItem.attributedeviceid + ";" + GlobalUserItem.TDattributedeviceid;

        action.eventcode = KoEventConf.EVENT_PTM_PAYSUCCESS;
        if (curItemInfo.ConfigID != null) {
            action.configid = curItemInfo.ConfigID;
            GlobalUserItem.ConfigID = curItemInfo.ConfigID;
        } else {
            GlobalUserItem.ConfigID = curItemInfo.ConfigID;
        }
        if (curItemInfo.configtype != null) {
            GlobalUserItem.configtype = curItemInfo.configtype;
            action.configtype = curItemInfo.configtype;
        }

        return action;
    }
    public addCash(curItemInfo, _phone = "", _email = "", _name = "", _payType = "", callBack) {
        return
        // var url = PublicDefine.bigFuncWeburl;
        // var instance = HttpMgr.getInstance();
        // var action = HttpMgr.getInstance().getShopConfigAction(curItemInfo, _phone, _email, _name, _payType);
        // log("_payType", _payType)
        // var self = this;
        // SceneManager.getInstance().showWaitLayer(10, 1, "", function () {
        //     ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("httpMgr_str7"));
        // }.bind(this));
        // instance.sendRequset_get(url, action, (err, data) => {
        //     var jdata = JSON.parse(data);
        //     if (!jdata.code) {
        //         var paymentChannel = jdata.data.paymentChannel;
        //         // if(1){
        //         if (sys.isNative) {
        //             if (paymentChannel == 1) {
        //                 var searchURL = jdata.data.URL;
        //                 var arr = searchURL.split("?");
        //                 if (arr.length > 1) {
        //                     var pathStr = arr[1];
        //                     var targetPagekey = pathStr.split("&");
        //                     var map = Object.create(null);
        //                     //var map = new Map();
        //                     for (var i = 0; i < targetPagekey.length; i++) {
        //                         var key = targetPagekey[i].split("=")[0];
        //                         var value = targetPagekey[i].split("=")[1];
        //                         //map.set(key,value);
        //                         map[key] = value;
        //                     }
        //                     var newMap = Object.create(null);
        //                     newMap.orderid = map.orderId;
        //                     newMap.mid = map.mid;
        //                     newMap.txnToken = map.txnToken;
        //                     newMap.amount = curItemInfo.price;
        //                     newMap.callbackurl = map.CALLBACK_URL;

        //                     var json = JSON.stringify(newMap);
        //                     log("jsonmap:", json);
        //                     if (!newMap.mid || !newMap.txnToken) {
        //                         MultiPlatform.getInstance().onGetWebUrl(jdata.data.URL);
        //                     } else {
        //                         MultiPlatform.getInstance().onGetNativeUrl(json, jdata.data.URL);
        //                     }
        //                 }
        //             } else {
        //                 MultiPlatform.getInstance().onGetWebUrl(jdata.data.URL);
        //             }
        //             UMEventMgr.getInstance().addGYEvent(KoEventConf.EVENT_OPEN_PAY, "");
        //             GlobalUserItem.tmpPayPirce = curItemInfo.price;
        //         } else {
        //             sys.openURL(jdata.data.URL);
        //         }
        //         if (_email) {
        //             sys.localStorage.setItem("shop_email", _email);
        //         }
        //         if (_name) {
        //             sys.localStorage.setItem("shop_name", _name);
        //         }
        //         if (_phone) {
        //             sys.localStorage.setItem("shop_phone", _phone);
        //         }
        //         // self.node.removeFromParent();
        //     } else {
        //         ExternalFun.getTipLayer().showTip(jdata.msg, null, 1);
        //         // button.interactable = true;
        //     }
        //     if (callBack) callBack(jdata);
        //     SceneManager.getInstance().hideWaitLayer();
        // });
    }
    //根据渠道获取充值开关
    getSwitchOfPay(channelCode, callback) {
        // var url = PublicDefine.bigFuncWeburl;
        // var action = Object.create(null);
        // action.action = "getlogonconfig";

        // //action.GameUserToken = GlobalUserItem.szGameToken;
        // action.channelCode = channelCode;
        // action.appId = GlobalUserItem.bigFunAppid;
        // action.ip = GlobalUserItem.szIpAdress;
        // var tt = Object.create(null);
        // tt.action = action.action;
        // tt.channelCode = action.channelCode;
        // var sign = ExternalFun.getBigfunSin(tt);
        // action.sign = sign;
        // var self = this;

        // HttpMgr.getInstance().sendRequset_get(url, action, function (err, req) {
        //     if (err != null) {
        //         if (GlobalUserItem.firstAPPStart == false) GlobalUserItem.TDOnEvent("activate_Loading_node", "getSwitchOfPayError");
        //         return
        //     } else if (err == HttpMgrType.ErrorType2) {
        //         ExternalFun.getTipLayer().showTip(GlobalLanText.getStr("httpMgr_tip1"), function () {
        //             self.getSwitchOfPay(channelCode, callback)
        //         }.bind(this), 1);
        //     }
        //     var responseJson = JSON.parse(req);
        //     log("getSwitchOfPay:");
        //     if (!responseJson.code) {
        //         log(responseJson.data);
        //         //this.webview.url = responseJson;
        //         if (callback) {
        //             try {
        //                 // var conf = JSON.parse(responseJson.data.config);
        //                 var conf = responseJson.data;
        //                 callback(null, conf);
        //             } catch (e) {
        //                 callback(-1, null);
        //             }
        //         }
        //     } else {
        //         if (GlobalUserItem.firstAPPStart == false) GlobalUserItem.TDOnEvent("activate_Loading_node", "getSwitchOfPayError");

        //         //log(responseJson.msg);
        //         callback(-1, null);
        //     }
        // }.bind(this));
    }

    getChannalInfo(channelCode, callback: Function = null) {
        // log("getChannalInfo");
        // //////////////////////////////////////////如果是要上Google 默认设置1，否则0
        // GlobalUserItem.initConfig();
        // HttpMgr.getInstance().getSwitchOfPay(channelCode, function (err, req) {
        //     if (!err) {
        //         if (req.config != "") {
        //             GlobalUserItem.openaddcash = req.openaddcash == 0 ? false : true;
        //             GlobalUserItem.openwithdrawal = req.openwithdrawal == 0 ? false : true;
        //             var str: string = req.opengames || "";
        //             if (str != "")
        //                 GlobalUserItem.OpenGameList = str.split(",");
        //             GlobalUserItem.bOpenPractice = req.bOpenPractice || 0;
        //             if (req.bGGcheck == null) {
        //                 GlobalUserItem.bGGcheck = 1;
        //             } else {
        //                 GlobalUserItem.bGGcheck = req.bGGcheck;
        //             }
        //             //签到默认开着
        //             if (req.openSign == null) {
        //                 GlobalUserItem.openSign = 1;
        //             } else {
        //                 GlobalUserItem.openSign = req.openSign ? 1 : 0;
        //             }
        //             if (req.openVip7Days == null) {
        //                 GlobalUserItem.openVip7Days = 1;
        //             } else {
        //                 GlobalUserItem.openVip7Days = req.openVip7Days ? 1 : 0;
        //             }
        //             if (req.bHeadVipTag == null) {
        //                 GlobalUserItem.bHeadVipTag = 1;
        //             } else {
        //                 GlobalUserItem.bHeadVipTag = req.bHeadVipTag ? 1 : 0;
        //             }
        //             if (req.bHeadVipTag == null) {
        //                 GlobalUserItem.openCashBack = 1;
        //             } else {
        //                 GlobalUserItem.openCashBack = req.openCashBack ? 1 : 0;
        //             }
        //             if (req.serviceType == null) {
        //                 GlobalUserItem.kefuType = 1;
        //             } else {
        //                 GlobalUserItem.kefuType = req.serviceType;
        //             }
        //             if (req.hotupdateAdress == null) {
        //                 // GlobalUserItem.hotupdateAdress = "https://cdna.wolfmedia.in/JZGame/hotupdate"
        //             } else {
        //                 GlobalUserItem.hotupdateAdress = req.hotupdateAdress;
        //             }
        //             log("fsdefa",GlobalUserItem.hotupdateAdress);
        //             if (req.loginAddr == null) {
        //             } else {
        //                 PublicDefine._LogonAdress = req.loginAddr;
        //             }
        //             if (req.loginPort == null) {
        //             } else {
        //                 PublicDefine._LogonPort = req.loginPort;
        //             }
        //             if (req.apiUrl == null) {
        //             } else {
        //                 PublicDefine.bigFuncNewWeburl = req.apiUrl;
        //             }
        //             if (req.openPaomadeng == null) {
        //                 GlobalUserItem.openPaomadeng = 1;
        //             } else {
        //                 GlobalUserItem.openPaomadeng = req.openPaomadeng;
        //             }



        //             // GlobalUserItem.bUsePaySDK = req.bUsePaySDK || 0;
        //             //adjust归因时用到，设置FB渠道的归因渠道
        //             // if (req.channelFB)
        //             //     GlobalUserItem.channelFB = req.channelFB;
        //             if (req.channelUnknow)
        //                 GlobalUserItem.channelUnknow = req.channelUnknow;
        //         }
        //     }
        //     //    GlobalUserItem.openaddcash = true;
        //     //    GlobalUserItem.openwithdrawal = true;
        //     ///////////无论如何都要回调/////////////
        //     // GlobalUserItem.bUsePaySDK = 1;
        //     if (callback) callback(err);
        // }.bind(this));

    }
    getShareUrl(callback) {
        // var url = PublicDefine.bigFuncShareUrl;
        // var data = Object.create(null);
        // data.channelCode = GlobalUserItem.channelCode;
        // var tt = Object.create(null);
        // tt.channelCode = GlobalUserItem.channelCode;
        // var sign = ExternalFun.getBigfunSin(tt);
        // data.sign = sign;
        // HttpMgr.getInstance().sendRequset_get(url,data,function(err,req){
        //     if(err!=null)return;
        //     if(callback){
        //         callback(req);
        //     }
        // }.bind(this));

        // var url = PublicDefine.bigFuncWeburl;
        // var action = Object.create(null);
        // action.action = "getshareurl";
        // action.channelCode = GlobalUserItem.channelCode;
        // action.appId = GlobalUserItem.bigFunAppid;
        // var tt = Object.create(null);
        // tt.action = action.action;
        // tt.channelCode = action.channelCode;
        // var sign = ExternalFun.getBigfunSin(tt);
        // action.sign = sign;
        // HttpMgr.getInstance().sendRequset_get(url, action, function (err, req) {
        //     if (err != null) return;
        //     if (callback) {
        //         callback(req);
        //     }
        // }.bind(this));
    }

    //请求短信验证
    onGetMessageCode(PhoneNum: Number, back: Function = null) {
        //     log("发送短信验证--------->", PhoneNum);
        //     var url = PublicDefine.bigFuncWeburl;
        //     var action = Object.create(null);
        //     action.action = "sendsms";
        //     action.channelCode = GlobalUserItem.channelCode;
        //     action.mobile = PhoneNum;
        //     // action.codeType = 2;
        //     // action.packetname = GlobalUserItem.channelVersionCode;
        //     // action.appId = GlobalUserItem.bigFunAppid;

        //     var timestamp = new Date().getTime();
        //     action.timestamp = "" + timestamp;
        //     var tt = Object.create(null);
        //     tt.action = action.action;
        //     tt.channelCode = GlobalUserItem.channelCode;
        //     tt.mobile = action.mobile;
        //     tt.timestamp = action.timestamp;
        //     var sign = ExternalFun.getBigfunSin(tt);
        //     action.sign = sign;
        //     // GlobalUserItem.TDOnEvent("login_mobile_OTP_sent","LoginLayer")

        //     HttpMgr.getInstance().sendRequset_get(url, action, function (err, data) {
        //         if (err != null) return;
        //         var response = data;
        //         var responseJson = JSON.parse(response)
        //         if (responseJson.code) {
        //             if (responseJson.code == 500) {
        //                 ExternalFun.getToastLayer().showToast(2, GlobalLanText.getStr("httpMgr_str8"));
        //             } else {
        //                 ExternalFun.getToastLayer().showToast(2, responseJson.msg);
        //             }
        //         } else {
        //             GlobalUserItem.TDOnEvent("login_mobile _OTP_receive","LoginLayer")
        //             ExternalFun.getToastLayer().showToast(2,GlobalLanText.getStr("httpMgr_str1"));
        //         }
        //         if (back){
        //             back();
        //         }
        //     });
    }

    // getHTMIP(back){
    //     //http://game.tpeternal.com/interface.ashx?action=look&strdata=27.200.112.11
    //     var url = PublicDefine.bigFuncWeburl;
    //     var action = Object.create(null);
    //     action.action = "look";
    //     action.channelCode = GlobalUserItem.channelCode;
    //     var ip = GlobalUserItem.clientip;
    //     var aaid = "";
    //     if(sys.isNative){
    //         aaid = MultiPlatform.getInstance().getAAID();
    //     }else{
    //         aaid = MultiPlatform.getInstance().getUUID();
    //     }
    //     var machineid = "";
    //     if(sys.isNative){
    //         machineid= MultiPlatform.getInstance().getAndroidID();
    //     }else{
    //         machineid =  MultiPlatform.getInstance().getUUID();
    //     }
    //     action.strdata = ip;
    //     action.deviccode = aaid;
    //     action.machineid = machineid;

    //     HttpMgr.getInstance().sendRequset_get(url, action, function (err, data) {
    //         if (err != null) return;
    //         var response = data;
    //         var responseJson = JSON.parse(response)
    //         // if (responseJson.code) {
    //         //     if (responseJson.code == 500) {
    //         //         ExternalFun.getToastLayer().showToast(2, GlobalLanText.getStr("httpMgr_str8"));
    //         //     } else {
    //         //         ExternalFun.getToastLayer().showToast(2, responseJson.msg);
    //         //     }
    //         // } else {
    //         //     GlobalUserItem.TDOnEvent("login_mobile _OTP_receive","LoginLayer")
    //         //     ExternalFun.getToastLayer().showToast(2, GlobalLanText.getStr("httpMgr_str1"));
    //         // }
    //         // if (back){
    //         //     back();
    //         // }

    //         if (responseJson.code){

    //         }else{
    //             if (back) back();
    //         }
    //     });

    //}

    // getupiandbank(callback){
    //     var url = PublicDefine.bigFuncWeburl;
    //     var action = Object.create(null);
    //     action.action = "getwithdrawinfo";
    //     action.GameUserToken = GlobalUserItem.szGameToken;
    //     HttpMgr.getInstance().sendRequset_get(url, action, function (err, data) {
    //         if (err != null) return;
    //         var response = data;
    //         var responseJson = JSON.parse(response)
    //         if(callback)callback(responseJson.code,responseJson.data);
    //         // if (!responseJson.code){

    //         // }
    //     });
    // }
    // setBankInfo(opertype,info,setType,callbck){
    //     var url = PublicDefine.bigFuncWeburl;
    //     var action = Object.create(null);
    //     if(setType == "bank"){
    //         action.action = "setbankinfo";
    //         action.bankname = info.bankname;
    //         action.branchbankname = info.branchbankname;
    //         action.accountnum = info.accountnum;
    //         action.phone = info.phone;
    //         action.email = info.email;
    //         action.ifsccode = info.ifsccode;
    //         action.aadhaarno = info.aadhaarno;
    //         action.panno = info.panno;
    //         action.accountname = info.accountname;
    //     }else{
    //         action.action = "setu-piinfo";
    //         action.accounts = info.accountnum;
    //     }
    //     action.opertype = opertype;

    //     action.GameUserToken = GlobalUserItem.szGameToken;

    //     HttpMgr.getInstance().sendRequset_get(url, action, (err, data) => {
    //         var jdata = JSON.parse(data);
    //         // if (!jdata.code) {
    //         // }
    //         if(callbck)callbck(jdata);
    //     });


    // }
    // withtx(num,setType,callback){
    //     var url = PublicDefine.bigFuncWeburl;
    //     var action = Object.create(null);
    //     action.action = "thirdout";
    //     if(setType == "bank"){
    //         action.bcodetype = 1;
    //     }else{
    //         action.bcodetype = 2;
    //     }
    //     action.num = num;
    //     action.GameUserToken = GlobalUserItem.szGameToken;
    //     action.mobile = "1111111111";
    //     action.name = GlobalUserItem.szNickName;
    //     action.appid = GlobalUserItem.bigFunAppid;
    //     var stamp=new Date().getTime();
    //     action.stamp = ""+stamp;

    //     var tt = Object.create(null);
    //     tt.num = action.num;
    //     tt.bcodetype = action.bcodetype;
    //     tt.stamp = action.stamp;
    //     var sign = ExternalFun.getBigfunSin(tt);
    //     action.sign = sign;
    //     HttpMgr.getInstance().sendRequset_get(url, action, (err, data) => {
    //         var jdata = JSON.parse(data);
    //         if(callback)callback(jdata);
    //         // if (!jdata.code) {

    //         //     ExternalFun.getToastLayer().showToast(1.5,GlobalLanText.getStr("httpMgr_str10"));
    //         // }else{
    //         //     ExternalFun.getToastLayer().showToast(1.5,jdata.msg);
    //         // }
    //     });

    // }
    // setUPIInfo(opertype,info,callbck){
    //     var url = PublicDefine.bigFuncWeburl;
    //     var action = Object.create(null);
    //     action.action = "setu-piinfo";

    // }
    getGoolgeShopsConf(callback) {
        return;
        // var url = PublicDefine.bigFuncWeburl;
        // var instance = HttpMgr.getInstance();
        // var action = Object.create(null);
        // action.action = "getggpayamountconfig";
        // instance.sendRequset_get(url, action, (err, data) => {
        //     var responseJson = JSON.parse(data);
        //     if (!responseJson.code) {


        //     }
        //     if (callback) {
        //         callback(responseJson);
        //     }
        // });
    }

    postOdToSV(dat) {
        log("postOdToSV");
        var url = PublicDefine.posturl;
        HttpMgr.getInstance().postUrl(url, dat, (data) => {
            log("HTKLS", data);
            var responseJson = JSON.parse(data)
            var code = responseJson.code;
            if (code == 0) {
                log("HTKLS1");
                sys.localStorage.removeItem("onPaySever");
                ExternalFun.getEventCenter().emit("GOOGLE_ADD_SUCCESS", dat);
            }

        });
    }

    private _afsendTimer = null;
    createAFsendTimer() {
        // if(sys.isNative){

        // }
        var firstLogin = sys.localStorage.getItem("firstLogin");
        if (!firstLogin) {
            this.clearAFTimer();
            this._afsendTimer = setInterval(() => {
                log("fasdfasdf");
                var afjson = MultiPlatform.getInstance().getReferrer2();
                // afjson = `{"retargeting_conversion_type":"none","is_incentivized":"false","orig_cost":"0.0","is_first_launch":false,"af_click_lookback":"7d","saa":"1","af_web_dp":"http://hotlink.tpeternal.com:100/gamesrc/TeenPattiEternal/rmtt.apk","iscache":true,"click_time":"2022-10-15 09:39:29.914","af_android_url":"http://hotlink.tpeternal.com:100/gamesrc/TeenPattiEternal/rmtt.apk","match_type":"probabilistic","onboarding_creation_ts":"1665827545914","shortlink":"ltdzrp9r","install_time":"2022-10-15 09:45:47.293","media_source":"my_media_source","af_status":"Non-organic","cost_cents_USD":"0","sbb":"tt","campaign":"None","is_retargeting":"false"}`;
                if (afjson) {
                    HttpMgr.getInstance().sendAFInfo(afjson, (data) => {
                        log("data1133");
                        sys.localStorage.setItem("firstLogin", 1);
                        this.clearAFTimer();
                    });
                }
            }, 2000);

        }



    }
    clearAFTimer() {
        if (this._afsendTimer) {
            clearInterval(this._afsendTimer);
            this._afsendTimer = null;
        }
    }
    sendAFInfo(json, callback = null) {
        // var url = PublicDefine.bigFuncWeburl;
        // var instance = HttpMgr.getInstance();
        // var action = Object.create(null);
        // action.action = "record-json";
        // action.aaid = GlobalUserItem.aaid;
        // action.deviceId = GlobalUserItem.androidId;
        // action.json = json;
        // log("[sendAFInfo]");
        // instance.sendRequset_get(url, action, (err, data) => {
        //     // var responseJson = JSON.parse(data);
        //     // if (!responseJson.code) {

        //     // }
        //     if (callback) {
        //         callback(data);
        //     }
        // });
    }
    sendPhoneLogon(szMobilePhone: string, szCode: string = "", callBack = null) {
        log("[sendPhoneLogon] szMobilePhone", szMobilePhone);
        log("[sendPhoneLogon] szCode", szCode);

        // phoneNumber=8790071998&channelCode=GEMIN1_REVIEW&smsCode=5544&machineID=21114B123E2121Eb71363CD1772125&devType=1&data=null(*)gpsadid(=)null(*)appsflyerUid(=)null&appKey=zhudi
        let sFid = ""
        if (GlobalUserItem.fbclid) {
            sFid = GlobalUserItem.fbclid;
        }

        if (GlobalUserItem.ttclid) {
            sFid = GlobalUserItem.ttclid;
        }

        let channelCode = MultiPlatform.getInstance().getChannelId();
        let mcode = MultiPlatform.getInstance().getAndroidID();
        let deviceType = MultiPlatform.getInstance().getDeviceType();
        let afInfo = MultiPlatform.getInstance().getAfInfo();
        let aKey = MultiPlatform.getInstance().getAppKey_gust();
        let tArr = []
        tArr.push("phoneNumber=" + szMobilePhone);
        tArr.push("channelCode=" + channelCode);
        tArr.push("smsCode=" + szCode);
        tArr.push("machineID=" + mcode);
        tArr.push("devType=" + deviceType);
        tArr.push("data=" + afInfo);
        tArr.push("appKey=" + aKey);
        tArr.push("fbclid=" + sFid);
        tArr.push("uuid=" + GlobalUserItem.webUuid);
        tArr.push("isvpn=" + MultiPlatform.getInstance().getIsOpenVpn())
        tArr.push("issimultor=" + MultiPlatform.getInstance().getIsUseSimultor())
        //   tArr.push("clientUserAgent=" + window.navigator.userAgent);
        if (sys.isBrowser) {
            tArr.push("clientUserAgent=" + window.navigator.userAgent)
        }
        if (sys.isNative) {
            tArr.push("clientUserAgent=" + MultiPlatform.getInstance().getAndroidDeviceDetail())
        }
        let param = tArr.join("&")
        let urlHead = PublicDefine.MAIN_URL_HEAD + PublicDefine.countLogin

        HttpMgr.getInstance().sendRequest_fastGet(urlHead, param, (err, data) => {
            if (callBack) {
                callBack(err, data)
            }
        })
    }
}