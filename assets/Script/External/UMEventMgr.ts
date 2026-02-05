
/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
import { PublicDefine } from "../Model/PublicDefine";
import { GlobalUserItem } from "../Model/GlobalUserItem";
import { KoEventConf } from "../Model/HallConst";
import { Component, _decorator, log, native, sys } from "cc";
const {ccclass, property} = _decorator;

@ccclass("UMEventMgr")
export  class UMEventMgr extends Component {
    
    private static instance: UMEventMgr;
    //作为全局 安卓调用
    public static getInstance(): UMEventMgr {
        if (!this.instance) {
            this.instance = new UMEventMgr();
        }
        return this.instance;
    }

    public UMAppEvent(eventId:string,label:string = ""){
        var realId = "";
        if(GlobalUserItem.lUserScore>40){
            realId = "other_" + eventId;
        }else if(GlobalUserItem.lUserScore>5){
            realId = "u40_" + eventId;
        }else if(GlobalUserItem.lUserScore>0.5){
            realId = "u5_" + eventId;
        }else if(GlobalUserItem.lUserScore>0){
            realId = "u0.5_" + eventId;
        }else if(GlobalUserItem.lUserScore == 0){
            realId = "u0_" + eventId;
        }
        this.UMAppEventAction(realId,label);
    }
    public UMAppGameEventBuy(item:string,price:number){
        log(`TS UMAppGameEventBuy item:${item},price:${price}`);
        if (sys.platform == sys.Platform.ANDROID) {
            // native.reflection.callStaticMethod(GlobalUserItem.androidpackageName+"/umeng/UMAppMgr", "UMGameEventBuy", "(Ljava/lang/String;I)V",item,price);
        }
    }

    public UMAppEventAction(eventId:string,label:string = ""){
        log(`TS UMAppEvent eventId:${eventId},label:${label}`);
        if (sys.platform == sys.Platform.ANDROID) {
            // native.reflection.callStaticMethod(GlobalUserItem.androidpackageName+"/umeng/UMAppMgr", "UMAppEvent", "(Ljava/lang/String;Ljava/lang/String;)V",eventId,label);
        }
    }
    //非金额事件
    public addGYEvent(eventId:string,label:string = ""){
        if(GlobalUserItem.gyType == PublicDefine.gy_type_kochava){
            this.KochavaEvent(eventId,label);
        }else if(GlobalUserItem.gyType == PublicDefine.gy_type_adjust){
            this.addAdrustEvent(eventId,label);
        }
    }
    public KochavaEvent(eventId:string,label:string = ""){
        log(`TS UMAppEvent eventId:${eventId},label:${label}`);
        if (sys.platform == sys.Platform.ANDROID) {
            // native.reflection.callStaticMethod(GlobalUserItem.androidpackageName+"/Third/KochavaEvent", "addEvent", "(Ljava/lang/String;Ljava/lang/String;)V",eventId,label);
        }
    }
    public addAdrustEvent(eventId:string,label:string = ""){
        var eventValue = GlobalUserItem.getEventId(eventId);
        log(`TS addAdrustEvent:${eventValue},label:${label}`);
        if (sys.platform == sys.Platform.ANDROID) {
            native.reflection.callStaticMethod(GlobalUserItem.androidjsbName+"/thirdjwsvwdb", "addAdrustEvent", "(Ljava/lang/String;Ljava/lang/String;)V",eventValue,label);
        }
    }
    public addAdjRevenue(eventId:string,num:number,currency:string = "INR"){
        var eventValue = GlobalUserItem.getEventId(eventId);
        log(`TS addAdjRevenue:${eventValue}`);
        if (sys.platform == sys.Platform.ANDROID) {
            // native.reflection.callStaticMethod(GlobalUserItem.androidpackageName+"/Third/skbdaojSma", "skeSmca", "(Ljava/lang/String;ILjava/lang/String;)V",eventValue,num,currency);
        }

    }

    public getPurchaseLevel(value:number,eventKey:string = KoEventConf.EVENT_PTM_PAYSUCCESS){
        let eventId = ""
        if(value>0&&value<=50){
            eventId = `0_50_${eventKey}`;
        }else if(value>50&&value<=100){
            eventId = `50_100_${eventKey}`;
        }else if(value>100&&value<=500){
            eventId = `100_500_${eventKey}`;
        }else if(value>500&&value<=1000){
            eventId = `500_1000_${eventKey}`;
        }else if(value>1000&&value<=5000){
            eventId = `1000_5000_${eventKey}`;
        }else{
            eventId = `morethan5000_${eventKey}`;
        }
        return eventId;
    }
    
    // update (dt) {}
}
