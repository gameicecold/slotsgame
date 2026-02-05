// // //周卡签到

// import { _decorator, Component, Button, Node, instantiate, log } from 'cc';
// const {ccclass, property} = _decorator;

// import { ExternalFun } from "../../../../../Script/External/ExternalFun";
// import { HallDataMgr } from "../../External/HallDataMgr";
// import { HallFrame } from "../../Model/HallFrame";
// import { PersistRootMgr } from "../../public/PersistRootMgr";
// import { rwdList } from "../rwdList";
// import { WkdaysItem } from "./WkdaysItem";
// import { WkInfoItem } from "./WkInfoItem";
// import { WksignItem } from "./WksignItem";
// import { GlobalLanText } from "../../../../../Script/Lan/GlobalLanText";

// @ccclass('WksinL')


// export class WksinL extends Component {

//     @property(Button)
//     bskgain: Button = null;
//     @property(Button)
//     bskclose: Button = null;
//     @property(Node)
//     llsinenode: Node = null;
//     @property(Node)
//     hconteknt: Node = null;

//     @property(Node)
//     irewardItem: Node = null;
//     @property(Node)
//     conrent: Node = null;

    
//     private skday = 7;
//     // LIFE-CYCLE CALLBACKS:

//     // onLoad () {}

//     start () {
//         ExternalFun.getEventCenter().on("MSG_VPGAIN_RESULT",this.signReResult,this);
//         this.bskgain.node.on(Node.EventType.TOUCH_END, this.clickGain, this);
//         this.bskclose.node.on(Node.EventType.TOUCH_END, this.cickgb, this);
//         this.createk();
//         this.skday = HallDataMgr.getInstance().DayState.dwAllDayCount;
//     }

//     addervent(){
//         var data = HallDataMgr.getInstance().DayState;
//         if(data){
//             this.conrent.removeAllChildren();
//             // var itme = instantiate(this.irewardItem);
//             // itme.active = true;
//             // this.conrent.addChild(itme);
//             // var sp = itme.getComponent(WkInfoItem);
//             // sp.initdataed(st);
//             if(data.dwGiveARound){
//                 let pre = instantiate(this.irewardItem);
//                 let presp = pre.getComponent(WkInfoItem);
//                 presp.selabl(data.dwGiveARound)
//                 presp.setSPirt(3);
//                 pre.active = true;
//                 this.conrent.addChild(pre);
//             }
//             if(data.dwGiveBRound){
//                 let pre = instantiate(this.irewardItem);
//                 let presp = pre.getComponent(WkInfoItem);
//                 presp.selabl(data.dwGiveBRound)
//                 presp.setSPirt(4);
//                 pre.active = true;
//                 this.conrent.addChild(pre);
//             }
    
//             if(data.dwGiveScore){
//                 let pre = instantiate(this.irewardItem);
//                 let presp = pre.getComponent(WkInfoItem);
//                 presp.selabl(data.dwGiveScore);
//                 presp.setSPirt(1);
//                 pre.active = true;
//                 this.conrent.addChild(pre);
//             }
//             if(data.dwGiveCashBack){
//                 let pre = instantiate(this.irewardItem);
//                 let presp = pre.getComponent(WkInfoItem);
//                 presp.selabl(data.dwGiveCashBack);
//                 presp.setSPirt(2);
//                 pre.active = true;
//                 this.conrent.addChild(pre);
//             }
//         }
//     }

//     clickGain(){
//         log("hfekt");
//         let DayState = HallDataMgr.getInstance().DayState;
//         if(DayState.dwCanGetDayCount > 0){
//             HallFrame.getInstance().sendGainDayReward();
//         }else{
//             ExternalFun.getToastLayer().showToast(2,GlobalLanText.getStr("wksinL_str1"));
//         }
//     }
//     cickgb(){
//         this.node.removeFromParent();
//     }

//     signReResult(data){
//         let DayState = HallDataMgr.getInstance().DayState;
//         if(DayState.dwAllDayCount == 0){
//             DayState.dwAllDayCount = this.skday;
//             DayState.dwHaveGetDayCount = this.skday;
//             // this.node.removeFromParent();
//             // return;
//         }

//         var layer = PersistRootMgr.getInstance().addRwardListPre();
//         var laysp = layer.getComponent(rwdList);
//         laysp.createList(data);
//         ExternalFun.getEventCenter().emit("MSG_UPDATE_WEATH");
        
//         // if(DayState.dwCanGetDayCount == 0){

//         // }
//         this.createk();
//     }

//     createk(){
//         let DayState = HallDataMgr.getInstance().DayState;
//         // DayState.dwHaveGetDayCount;
//         var enableNum = DayState.dwCanGetDayCount+DayState.dwHaveGetDayCount;//2,0
//         for(let i=0;i<this.hconteknt.children.length;i++){
//             let child = this.hconteknt.children[i];
//             let item = child.getComponent(WksignItem);
//             if(DayState.dwHaveGetDayCount<i+1){
//                 item.initsel(i+1,false);
//             }else{
//                 item.initsel(i+1,true);
//             }
//             // if(i>=DayState.dwHaveGetDayCount&&i<enableNum){

//             // }
//             item.setblue(i>=DayState.dwHaveGetDayCount&&i<enableNum);
//         }

//         for(let i =0;i<this.llsinenode.children.length;i++){
//             var child = this.llsinenode.children[i];
//             var bule = child.children[1];
//             var huang = child.children[0];
//             if(DayState.dwHaveGetDayCount>i+1){
//                 //lan
//                 bule.active = true;
//                 huang.active = false;
//             }else{
//                 //huang
//                 bule.active = false;
//                 huang.active = true;
//             }
//         }
//         this.addervent();
//     }

//     // update (dt) {}
// }
