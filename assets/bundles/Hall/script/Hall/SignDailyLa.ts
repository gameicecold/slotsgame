// import { _decorator, Component, Node, Button, log } from 'cc';
// const {ccclass, property} = _decorator;

// import { AudioPlay } from "../../../../Script/External/AudioPlay";
// import { ExternalFun } from "../../../../Script/External/ExternalFun";
// import { HallConfig, sevenDaysSignItem } from "../../../../Script/External/HallConfig";
// import { WebapiCountdown, API_TYPE } from "../../../../Script/External/WebapiCountdown";
// import { WindowAction, TYPE_WINDOW_ACTION } from "../../../../Script/External/WindowAction";
// import { GlobalUserItem } from "../../../../Script/Model/GlobalUserItem";
// import { HttpMgr } from "../../../../Script/Net/HttpMgr";
// import { HallDataMgr } from "../External/HallDataMgr";
// // import { CMD_CheckInResult } from "../Head/CMD_HallFrame";
// // import { HallFrame } from "../Model/HallFrame";
// import { PersistRootMgr } from "../public/PersistRootMgr";
// import { DailySign7DaysItem } from "./Item/DailySign7DaysItem";
// import { rwdList } from "./rwdList";

// @ccclass('SignDailyLa')
// export class SignDailyLa extends Component {
//     @property(Node)
//     rkcont: Node | null = null;
//     @property(Node)
//     dailyItem: Node | null = null;
//    // @property(Button)
//    // but_vip: Button = null;
//     @property(Button)
//     but_get: Button | null = null;
//    // @property(Button)
//    // but_tomorrow: Button = null;
//     private callback ;
//    // LIFE-CYCLE CALLBACKS:
//    // onLoad () {}
//     start () {
//         ExternalFun.getEventCenter().on("MSG_DAILY_SIGN_STATE",this.onSignState,this);
//         // ExternalFun.getEventCenter().on("MSG_DAILY_SIGN_RESULT",this.onGetSign,this);
//         WindowAction.getInstance().playAction(this.node,TYPE_WINDOW_ACTION.WINACTION_FADEIN);
//        // HallFrame.getInstance().sendSignState();
//         var signState = HallDataMgr.getInstance().signInfo;
//         if(signState){
//         this.initItem();
//         }

//     }
//     onDisable(){
//         ExternalFun.getEventCenter().targetOff(this);
//     }
//     onSignState(data){
//         log("onSignState2");
//         this.initItem();
//     }
//     initItem(){
//         log("fds11");
//         var signState = HallDataMgr.getInstance().signInfo;
//        // var nGotPackageID  =signState.nGotPackageID;
//         var nGotPackageID = [];
//         var mapGot = {};
//         if(signState.SinginHistroy){
//             nGotPackageID = signState.SinginHistroy.split(';');
//             if(nGotPackageID[nGotPackageID.length-1] == ""){
//                 nGotPackageID.pop();
//             }
//             for(let i=0;i<nGotPackageID.length;i++){
//                 var ind = parseInt(nGotPackageID[i]);
//                 mapGot[ind] = 1;
//             }
//         }
//         for(let i=0;i<this.rkcont.children.length;i++){
//             var item = this.rkcont.children[i];
//             var dailyItemSp = item.getComponent(DailySign7DaysItem);
//             var dayIndex = i+1;
//             let wSeriesDate = signState.wSeriesDate;
//             let nStatus = "";
//            // var info = conf[i];
//             if(dayIndex<wSeriesDate){
//                 if(mapGot[i+1]){
//                     nStatus = "hasSign";
//                 }else{
//                     nStatus = "expired";
//                 }
//             }else if(dayIndex == wSeriesDate){
//                 log("wSeriesDate")
//                 if(signState.bTodayChecked){
//                     nStatus = "hasSign";
//                     this.but_get.node.active = false;
//                 }else{
//                     nStatus = "canSign";
//                 }
//             }else{
//                 nStatus = "nosign";
//             }
//             dailyItemSp.setStatus(nStatus);
//             dailyItemSp.setsicon(nStatus,i+1);
//         }
//     }
//     // onGetSign(data:CMD_CheckInResult){
//     //     if(data.bSuccessed){
//     //     var layer = PersistRootMgr.getInstance().addRwardListPre();
//     //     var laysp = layer.getComponent(rwdList);
//     //     laysp.createList(data);
//     //     ExternalFun.getEventCenter().emit("MSG_UPDATE_WEATH");
//     //        // this.initItem();
//     //     var signState = HallDataMgr.getInstance().signInfo;
//     //     var myIndex = signState.wSeriesDate-1;
//     //     var dailyItemSp = this.rkcont.children[myIndex].getComponent(DailySign7DaysItem);
//     //     dailyItemSp.setStatus("hasSign");
//     //     }else{
//     //     ExternalFun.getToastLayer().showToast(2,data.szNotifyContent);
//     //     }
//     // }
//     clickrewd(){
//         //HallFrame.getInstance().sendSignR();
//     }
//     onClickClose(){
//         AudioPlay.getInstance().playWindowSound(0);

//         this.node.removeFromParent();
//         if ( this.callback) {
//             this.callback()
//         }
//     }
//     onClickVip(){
//         AudioPlay.getInstance().playWindowSound(1);

//         GlobalUserItem.TDOnEvent("weekvip_click","SigninLayer");

//        // ExternalFun.getEventCenter().emit("MSG_ADD_VIPLAYER");
//     }
   
//    // setCallback(callback) {
//    //     this.callback  = callback;
//    // }
//    // onDailySign(data){
//    //     this.getDalySign(HallConfig.sign7daysArray);
//    //     this.getSignStatus();
//    // }
//    // public async getSignStatus(){
//    //     var isEnable = WebapiCountdown.getInstance().isEnableApi(API_TYPE.API_get7DaysSignState);
// 	// 	if(isEnable){
// 	// 		await this.get7DaysSignStatePromise();
// 	// 		//签到两分钟一次刷新
// 	// 		WebapiCountdown.getInstance().startApiCD(API_TYPE.API_get7DaysSignState,2);
//    //     }
//    //     if(this.node.isValid){
//    //         this.updateStatus();
//    //     }
//    // }
//    // get7DaysSignStatePromise(){
//    //     return new Promise((resolve,reject)=>{
// 	// 		HttpMgr.getInstance().get7DaysSignState((err,data)=>{
// 	// 			HallConfig.setSignState(data);
// 	// 			resolve(data);
// 	// 		});
//    //     });
// 	// }
    
    
//    // updateStatus(){
//    //     log("updateStatus")
//    //     var signState = HallConfig.signState;
//    //     var nGotPackageID  =signState.nGotPackageID;
//    //     var conf = HallConfig.sign7daysArray;
//    //     for(let i=0;i<this.rkcont.childrenCount;i++){
//    //         var child = this.rkcont.children[i];
//    //         var dailyItemSp = child.getComponent(DailySign7DaysItem);
//    //         var dayIndex = i+1;
//    //         let wSeriesDate = signState.SeriesDate;
//    //         let nStatus = "";
//    //         var info = conf[i];
//    //         if(dayIndex<wSeriesDate){
//    //             if(nGotPackageID[i]){
//    //                 nStatus = "hasSign";
//    //             }else{
//    //                 nStatus = "expired";
//    //             }
//    //         }else if(dayIndex == wSeriesDate){
//    //             log("wSeriesDate")
//    //             if(signState.TodaySignIned){
//    //                 nStatus = "hasSign";
//    //                 this.but_get.node.active = false;
//    //                 this.but_tomorrow.node.active = true;
//    //             }else{
//    //                 nStatus = "canSign";
//    //             }
//    //         }else{
//    //             nStatus = "nosign";
//    //         }
//    //         dailyItemSp.setIcon(conf[i].TypeID,conf[i].BoxLevel,nStatus);
//    //         dailyItemSp.setStatus(nStatus);
//    //         dailyItemSp.setIcon(info.TypeID,info.BoxLevel,nStatus);
//    //     }
//    // }
//    // private dailyconf:Array<sevenDaysSignItem> = null;
//    // getDalySign(conf:Array<sevenDaysSignItem>){
//    //     this.dailyconf = conf;
//    //     // this.content.removeAllChildren();
//    //     for(let i=0;i<conf.length;i++){
//    //         var info = conf[i];
//    //         var pre = this.rkcont.children[i];
//    //         var dailyItemSp = pre.getComponent(DailySign7DaysItem);
//    //         dailyItemSp.setData(null);
//    //         dailyItemSp.setLabIndex(i+1);
//    //         dailyItemSp.setLabs(info.TypeID,info.RandMin,info.RandMax,info.Vip1Get,info.Vip2Get,info.Vip3Get);
//    //     }
//    // }
//    // getDailySignReward(){
//    //     AudioPlay.getInstance().playWindowSound(1);
//    //     HallFrame.getInstance().sendSignR();
//    //     // GlobalUserItem.TDOnEvent("daily_getbouns_click","day",String(HallConfig.signState.SeriesDate));
//    //     // HttpMgr.getInstance().get7DaysSignReward((err,data)=>{
//    //     //     log("getDailySignReward");
//    //     //     if(!err){
//    //     //         var myIndex = HallConfig.signState.SeriesDate-1;
//    //     //         var dailyItemSp = this.content.children[myIndex].getComponent(DailySign7DaysItem);
//    //     //         dailyItemSp.setStatus("hasSign");
//    //     //         // var score = data.RewordScore/10000;
//    //     //         var score = data.RewordScore;
//    //     //         this.but_get.node.active = false;
//    //     //         this.but_tomorrow.node.active = true;
//    //     //         ExternalFun.getToastLayer().showToast(2,`${GlobalUserItem.getCurrentTagStr()}${score} Reward received`);
//    //     //         // GlobalUserItem.lUserScore = data.Score/10000+data.InsureScore/10000;
//    //     //         GlobalUserItem.lUserScore = data.Score+data.InsureScore;
//    //     //         ExternalFun.getEventCenter().emit("MSG_UPDATE_WEATH");
//    //     //         HallConfig.signState.nGotPackageID[myIndex] = 1;
//    //     //         HallConfig.signState.TodaySignIned = 1;
//    //     //     }else{
//    //     //         GlobalUserItem.TDOnEvent("daily_getbouns_click",String(HallConfig.signState.SeriesDate),"0");
//    //     //         ExternalFun.getToastLayer().showToast(1.5,data.ErrorDescribe);
//    //     //     }
            
//    //     // });
//    // }
// }

