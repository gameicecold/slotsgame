
/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
import { log } from "cc";
import { ExternalFun } from "../../../../Script/External/ExternalFun";
import { MultiPlatform } from "../../../../Script/External/MultiPlatform";
import { Param } from "../../../../Script/External/Param";
import { GlobalUserItem } from "../../../../Script/Model/GlobalUserItem";
import { PublicDefine } from "../../../../Script/Model/PublicDefine";
import SceneManager from "../../../../Script/Model/SceneManager";
import { HttpMgr,ReadyState } from "../../../../Script/Net/HttpMgr";
export enum HttpMgrTyp {
    CorrectType = null,

    ErrorType1 = -1,
    ErrorType2 = -2,

}

export class HallHttpMgr {
    private static instance: HallHttpMgr = null;

    public static getInstance() {
        if (!this.instance) {
            this.instance = new HallHttpMgr();
        }
        return this.instance;
    }
    public sendRequset_get(url: string, data, callback = null) {
        log("[sendRequset_get]")
        if (GlobalUserItem.szGameToken) {
            if (GlobalUserItem.szGameToken.length > 0) {
                data.GameUserToken = GlobalUserItem.szGameToken
            }
        }

        var _url = this.createURL(url, data);
        return this.getRequest(_url, callback);
    }
    private getRequest(url, handler): XMLHttpRequest {

        var xhr = new XMLHttpRequest();
        log("`getRequest`");

        log(url);

        xhr.open("GET", url, true);
        //xhr.setRequestHeader("Access-Control-Allow-Origin","*");
        //xhr.setRequestHeader("Content-Type", "application/json;charset=UTF-8");
        //xhr.setRequestHeader( 'Content-Type', 'application/x-www-form-urlencoded' );
        xhr.onreadystatechange = function () {
            if (xhr.readyState == ReadyState.Loaded) {
                if ((xhr.status >= 200 && xhr.status < 400)) {
                    log(url);
                    log("HallHttpMgr getRequest onreadystatechange 200-400");
                    //log("http res(" + xhr.responseText.length + "):" + xhr.responseText);
                    try {
                        //var ret = JSON.parse(xhr.responseText);
                        if (handler) {
                            handler(HttpMgrTyp.CorrectType, xhr.responseText);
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
                        handler(HttpMgrTyp.ErrorType1);
                    }
                    //ExternalFun.getToastLayer().showToast(2,"network error");
                }
            }
        };
        xhr.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
        xhr.onerror = function () {
            if (handler) {
                handler(HttpMgrTyp.ErrorType2, " ");
            }
        }
        xhr.send();
        return xhr;
    }
    public createURL(url, data) {
        let _url = url;
        if (data) {
            let str = "?";
            for (let k in data) {
                if (str != "?") {
                    str += "&";
                }
                str += k + "=" + data[k];
            }
            _url += encodeURI(str);
            //_url += str;
        }
        return _url;
    }

    public sendRequset_post(url: string, data, callback = null) {
        var _url = this.createURL(url, data);
        return this.postUrl(_url, data, callback);
    }
    public postUrl(url, data, callback = null) {
        let xhr = new XMLHttpRequest();

        //设置提交数据的方式，application/json json传输数据用的比较多
        log("//////////////////////////", callback);
        // log(JSON.stringify(data));
        log(url);
        log("//////////////////////////");
        xhr.open('POST', url, true);
        // xhr.setRequestHeader("Content-Type", "application/json;charset=UTF-8");
        xhr.setRequestHeader("Content-Type", "application/json");
        xhr.onreadystatechange = function () {
            log("HallHttpMgr postUrl onreadystatechange ");
            if (xhr.readyState == ReadyState.Loaded) {
                if (xhr.status == 200) {
                    log("HallHttpMgr postUrl onreadystatechange 200");
                    log(xhr.response);
                    if (callback) {
                        log("HallHttpMgr postUrl onreadystatechange callback");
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
    }
    ////////////////////////////////////////////////////////////////////////

    getGoolgeShopsConf(callback) {
        // var url = PublicDefine.bigFuncWeburl;
        // var instance = HallHttpMgr.getInstance();
        // var action = Object.create(null);
        // action.action = "getggpayamountconfig";
        // instance.sendRequset_get(url, action, (err, data) => {
        //     var responseJson = JSON.parse(data);
        //     if (!responseJson.code) {


        //     }
        //     if (callback) {
        //         callback(responseJson.data);
        //     }
        // });
    }

    // GameUserToken  用户token
    // commoditytype 充值商品类型（1普通充值 2vip 3日卡 ）
    // commodityid 商品ID
    // channelcode 渠道编码
    // amount 货币金额 
    // sign 签名 （commoditytype commodityid channelcode ）
    getGoogleAddCoin(commoditytype, commodityid, callback) {
        // var url = PublicDefine.bigFuncWeburl;
        // var instance = HallHttpMgr.getInstance();
        // var action = Object.create(null);
        // action.action = "recharge_google";
        // action.GameUserToken = GlobalUserItem.szGameToken;
        // action.commoditytype = commoditytype
        // action.commodityid = commodityid
        // action.channelcode = GlobalUserItem.channelCode;
        // var tt = Object.create(null);
        // // tt.action = action.action;
        // tt.channelcode = GlobalUserItem.channelCode;
        // // tt.amount = action.amount;
        // tt.commoditytype = action.commoditytype;
        // tt.commodityid = action.commodityid;
        // var sign = ExternalFun.getBigfunSin(tt);
        // action.sign = sign;

        // SceneManager.getInstance().showWaitLayer(10);
        // instance.sendRequset_get(url, action, (err, data) => {
        //     var responseJson = JSON.parse(data);
        //     SceneManager.getInstance().hideWaitLayer();
        //     if (!responseJson.code) {
        //         // log(responseJson.data.orderid);
        //         if (callback) {
        //             callback(responseJson.data.orderid);
        //         }

        //     }
        // });;
    }

    getGZJPay(commoditytype, commodityid, callback, mobile = "3333333333", email = "chenboy2022123@mail.com") {
        // var url = PublicDefine.bigFuncWeburl;
        // var instance = HallHttpMgr.getInstance();
        // var action = Object.create(null);
        // action.action = "thirdin";
        // action.GameUserToken = GlobalUserItem.szGameToken;
        // action.commoditytype = commoditytype
        // action.commodityid = commodityid
        // action.channelcode = GlobalUserItem.channelCode;
        // action.mobile = mobile;
        // action.name = "" + GlobalUserItem.dwGameID;
        // action.email = email;
        // var tt = Object.create(null);
        // // tt.action = action.action;
        // tt.channelcode = GlobalUserItem.channelCode;
        // tt.commoditytype = action.commoditytype;
        // tt.commodityid = action.commodityid;
        // var sign = ExternalFun.getBigfunSin(tt);
        // action.sign = sign;

        // SceneManager.getInstance().showWaitLayer(10);
        // instance.sendRequset_get(url, action, (err, data) => {
        //     var responseJson = JSON.parse(data);
        //     SceneManager.getInstance().hideWaitLayer();
        //     if (callback) {
        //         callback(responseJson);
        //     }
        // });
    }

    goZJPay(commoditytype, commodityid, callback = null, mobile = "3333333333", email = "chenboy2022123@mail.com") {
        // HallHttpMgr.getInstance().getGZJPay(commoditytype, commodityid, (data) => {
        //     if (!data.code) {
        //         // log(responseJson.data.orderid);
        //         var info = data.data;
        //         if (sys.isBrowser) {
        //             sys.openURL(info.payInfo);
        //         } else {
        //             MultiPlatform.getInstance().onGetWebUrl(info.payInfo);
        //         }
        //     } else {
        //         ExternalFun.getToastLayer().showToast(1.5, data.msg);
        //     }
        //     if (callback) callback(data);
        // }, "3333333333", "chenboy2022123@mail.com");
    }
    getupiandbank(callback) {
        // var url = PublicDefine.bigFuncWeburl;
        // var action = Object.create(null);
        // action.action = "getwithdrawinfo";
        // action.GameUserToken = GlobalUserItem.szGameToken;
        // action.appid = GlobalUserItem.bigFunAppid;
        // HallHttpMgr.getInstance().sendRequset_get(url, action, function (err, data) {
        //     if (err != null) return;
        //     var response = data;
        //     var responseJson = JSON.parse(response)
        //     if (callback) callback(responseJson.code, responseJson.data);
        //     // if (!responseJson.code){

        //     // }
        // });
    }
    setBankInfo(opertype, info, setType, callbck) {
        // var url = PublicDefine.bigFuncWeburl;
        // var action = Object.create(null);
        // if (setType == "bank") {
        //     action.action = "setbankinfo";
        //     action.bankname = info.bankname;
        //     action.branchbankname = info.branchbankname;
        //     action.accountnum = info.accountnum;
        //     action.phone = info.phone;
        //     action.email = info.email;
        //     action.ifsccode = info.ifsccode;
        //     action.aadhaarno = info.aadhaarno;
        //     action.panno = info.panno;
        //     action.accountname = info.accountname;
        // } else {
        //     action.action = "setu-piinfo";
        //     action.accounts = info.accountnum;
        // }
        // action.opertype = opertype;

        // action.GameUserToken = GlobalUserItem.szGameToken;

        // HallHttpMgr.getInstance().sendRequset_get(url, action, (err, data) => {
        //     var jdata = JSON.parse(data);
        //     // if (!jdata.code) {
        //     // }
        //     if (callbck) callbck(jdata);
        // });


    }
    withtx(num, setType, callback) {
        // var url = PublicDefine.bigFuncWeburl;
        // var action = Object.create(null);
        // action.action = "thirdout";
        // if (setType == "bank") {
        //     action.bcodetype = 1;
        // } else {
        //     action.bcodetype = 2;
        // }
        // action.num = num;
        // action.GameUserToken = GlobalUserItem.szGameToken;
        // action.mobile = "1111111111";
        // action.name = GlobalUserItem.szNickName;
        // action.appid = GlobalUserItem.bigFunAppid;
        // var stamp = new Date().getTime();
        // action.stamp = "" + stamp;

        // var tt = Object.create(null);
        // tt.num = action.num;
        // tt.bcodetype = action.bcodetype;
        // tt.stamp = action.stamp;
        // var sign = ExternalFun.getBigfunSin(tt);
        // action.sign = sign;
        // HallHttpMgr.getInstance().sendRequset_get(url, action, (err, data) => {
        //     var jdata = JSON.parse(data);
        //     if (callback) callback(jdata);
        //     // if (!jdata.code) {

        //     //     ExternalFun.getToastLayer().showToast(1.5,"success");
        //     // }else{
        //     //     ExternalFun.getToastLayer().showToast(1.5,jdata.msg);
        //     // }
        // });

    }

    getCustomserver(callback) {
        // var url = PublicDefine.bigFuncWeburl;
        // var action = Object.create(null);
        // action.action = "kfinfo";
        // action.GameUserToken = GlobalUserItem.szGameToken;
        // HallHttpMgr.getInstance().sendRequset_get(url, action, (err, data) => {
        //     var jdata = JSON.parse(data);
        //     if (callback) callback(jdata);
        //     // if (!jdata.code) {

        //     //     ExternalFun.getToastLayer().showToast(1.5,"success");
        //     // }else{
        //     //     ExternalFun.getToastLayer().showToast(1.5,jdata.msg);
        //     // }
        // });
    }

    // 获取 游戏服 的主机和端口
    getGameServerInfo(kindId, roomLevel, callback) {
        let url = PublicDefine.MAIN_URL_HEAD + PublicDefine.getGameServerInfo;
        let param = []
        param.push("userId=" + GlobalUserItem.dwUserID);
        param.push("kindId=" + kindId);
        param.push("serverLevel=" + roomLevel);
        if (GlobalUserItem.bGGcheck)
        {
            param.push("&appKey=" + MultiPlatform.getInstance().getAppKey_gust());
        }

        HttpMgr.getInstance().sendRequest_fastGet(url, param.join("&"), callback);
    }

    getRoomListInfo(kindId, callback) {
        let url = PublicDefine.MAIN_URL_HEAD + PublicDefine.roomListInfo;
        let param = "GameKind=" + kindId;
        HttpMgr.getInstance().sendRequest_fastGet(url, param, callback);
    }

    // 7411212775
    // getNativeSwitch(callback){
    //     var url = PublicDefine.bigFuncWeburl;
    //     var instance = HallHttpMgr.getInstance();
    //     var action = Object.create(null);
    //     action.action = "getshowconfig";
    //     action.GameUserToken = GlobalUserItem.szGameToken
    //     instance.sendRequset_get(url, action, (err, data) => {
    //         var responseJson = JSON.parse(data);
    //         if (!responseJson.code) {
    //             log(responseJson.data.URL);
    //             if (callback) {
    //                 callback(responseJson.data.URL);
    //             }

    //         }
    //     });
    // }

    // getActivityList(portraitId,callback){
    //     var url = PublicDefine.bigFuncWeburl;
    //     var instance = HallHttpMgr.getInstance();
    //     var action = Object.create(null);
    //     action.action = "getrechargeactivities";
    //     action.GameUserToken = GlobalUserItem.szGameToken;
    //     if(portraitId != null){
    //         action.portraitId = portraitId;
    //     }
    //     instance.sendRequset_get(url, action, (err, data) => {
    //         var responseJson = JSON.parse(data);
    //         log("fsdseew");
    //         if (!responseJson.code) {
    //             log(responseJson.data.config);
    //             if (callback) {
    //                 callback(responseJson.data.config);
    //             }
    //         }
    //     });
    // }

    // //HttpMgr移植到这里
    // getCashback(callback) {
    //     var url = PublicDefine.bigFuncWeburl;
    //     var action = Object.create(null);
    //     action.action = "getcashback";
    //     action.GameUserToken = GlobalUserItem.szGameToken;
    //     action.version = "1";
    //     HttpMgr.getInstance().sendRequset_get(url, action, function (err, req) {
    //         if (err != null) return;
    //         var responseJson = JSON.parse(req);
    //         log("getCashback:");
    //         var data = responseJson.data;
    //         log(responseJson.data);
    //         callback(responseJson.code, data);
    //     }.bind(this));
    // }
    // getCashoutNum(callback) {
    //     var url = PublicDefine.bigFuncWeburl;
    //     var action = Object.create(null);
    //     action.action = "querycashback";
    //     action.GameUserToken = GlobalUserItem.szGameToken;
    //     action.version = "1";
    //     HttpMgr.getInstance().sendRequset_get(url, action, function (err, req) {
    //         if (err != null) return;
    //         var responseJson = JSON.parse(req);
    //         log("getCashoutNum:");
    //         var data = responseJson.data;
    //         log(responseJson.data);
    //         callback(responseJson.code, data);
    //     }.bind(this));
    // }

    // /*转盘配置*/
    // getCircleRotateConf(callback){
    //     var url = PublicDefine.bigFuncWeburl;
    //     var action = Object.create(null);
    //     action.action = "lottery";
    //     action.event = "item";
    //     action.GameUserToken = GlobalUserItem.szGameToken;
    //     HttpMgr.getInstance().sendRequset_get(url, action, function (err, req) {
    //         if (err != null) return;
    //         var responseJson = JSON.parse(req);
    //         log("getCircleRotateConf:",responseJson);
    //         var data = responseJson.data.item;
    //         log(responseJson.data);
    //         callback(responseJson.code, data);
    //     }.bind(this));
    // }

    // getMyCircleRotateConf(callback){
    //     var url = PublicDefine.bigFuncWeburl;
    //     var action = Object.create(null);
    //     action.action = "lottery";
    //     action.event = "config";
    //     action.GameUserToken = GlobalUserItem.szGameToken;
    //     HttpMgr.getInstance().sendRequset_get(url, action, function (err, req) {
    //         if (err != null) return;
    //         var responseJson = JSON.parse(req);
    //         log("getMyCircleRotateConf:",responseJson);
    //         var data = responseJson.data.config;
    //         log(responseJson.data);
    //         callback(responseJson.code, data);
    //     }.bind(this));
    // }

    // startCircleRotate(Level,callback){
    //     var url = PublicDefine.bigFuncWeburl;
    //     var action = Object.create(null);
    //     action.action = "lottery";
    //     action.event = "roll";
    //     action.Level = Level;
    //     action.GameUserToken = GlobalUserItem.szGameToken;
    //     HttpMgr.getInstance().sendRequset_get(url, action, function (err, req) {
    //         if (err != null) return;
    //         var responseJson = JSON.parse(req);
    //         log("startCircleRotate:",responseJson);
    //         var data = responseJson.data;
    //         log(responseJson.data);
    //         callback(responseJson.code, data);
    //     }.bind(this));
    // }

    // //shopconfig
    // public getShopHallConfig(callback) {
    //     var url = PublicDefine.bigFuncWeburl;
    //     var action = Object.create(null);
    //     action.action = "getrechargeconfig";
    //     action.channelCode = GlobalUserItem.channelCode;
    //     action.GameUserToken = GlobalUserItem.szGameToken;
    //     action.version = "1";
    //     HttpMgr.getInstance().sendRequset_get(url, action, function (err, req) {
    //         var self = this;
    //         if (err != null) return;
    //         var responseJson = JSON.parse(req);
    //         log("getShopHallConfig:",responseJson);
    //         if (!responseJson.code) {
    //             log(responseJson.data);
    //             //this.webview.url = responseJson;
    //             if (callback) {
    //                 try {
    //                     // var conf = responseJson.data.config;
    //                     // var promotion = responseJson.data.promotion;
    //                     callback(null, responseJson.data);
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
    // /**
    //  * 获取周卡配置信息
    //  */
    // getWeeklyConf(callback?) {
    //     var url = PublicDefine.bigFuncWeburl;
    //     var action = Object.create(null);
    //     action.action = "geteverydaypaygiveconfig";
    //     action.GameUserToken = GlobalUserItem.szGameToken;
    //     HttpMgr.getInstance().sendRequset_get(url, action, function (err, req) {
    //         if (err != null) return;
    //         var responseJson = JSON.parse(req);
    //         log("getWeeklyConf:",responseJson);
    //         var data = responseJson.data;
    //         log(responseJson.data);
    //         callback(responseJson.code, data);
    //     }.bind(this));
    // }

    // /**
    //  * 领取周卡
    //  */
    // getWeeklyRewad(ConfigID,callback?) {
    //     var url = PublicDefine.bigFuncWeburl;
    //     var action = Object.create(null);
    //     action.action = "geteverydaypaygive";
    //     action.GameUserToken = GlobalUserItem.szGameToken;
    //     action.configid = ConfigID;
    //     HttpMgr.getInstance().sendRequset_get(url, action, function (err, req) {
    //         if (err != null) return;
    //         var responseJson = JSON.parse(req);
    //         log("getWeeklyRewad:",responseJson);
    //         var data = responseJson.data;
    //         log(responseJson.data);
    //         callback(responseJson.code, data);
    //     }.bind(this));
    // }

    // /////////////////////////////////////////promise//////////////////////////////////////////
    // getShopHallConfigPromise() {
    //     return new Promise((resolve, reject) => {
    //         HallHttpMgr.getInstance().getShopHallConfig((err: any, data: any) => {
    //             resolve(data);
    //         });
    //     });
    // }

    // getWeeklyConfigPromise() {
    //     return new Promise((resolve, reject) => {
    //         HallHttpMgr.getInstance().getWeeklyConf((err: any, data: any) => {
    //             resolve(data);
    //         });
    //     });
    // }
}
