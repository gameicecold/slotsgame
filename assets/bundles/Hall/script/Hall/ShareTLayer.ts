// import { _decorator, Component, Button, Node, Label, log } from 'cc';
// const {ccclass, property} = _decorator;

// import { ExternalFun } from "../../../../Script/External/ExternalFun";
// import { MultiPlatform } from "../../../../Script/External/MultiPlatform";
// import { GlobalUserItem } from "../../../../Script/Model/GlobalUserItem";
// import { HallDataMgr } from "../External/HallDataMgr";
// import { PersistRootMgr } from "../public/PersistRootMgr";
// import { rwdList } from "./rwdList";
// import { ShaGainItem } from "./ShaGainItem";
// import { GlobalLanText } from "../../../../Script/Lan/GlobalLanText";

// @ccclass('ShareTLayer')
// export class ShareTLayer extends Component {
//     @property(Button)
//     ejclose: Button | null = null;
//     @property(Button)
//     jrbget1: Button | null = null;
//     @property(Button)
//     jrbget2: Button | null = null;
//     @property(Button)
//     bfbget: Button | null = null;
//     @property(Button)
//     bcoy: Button | null = null;
//     @property(Node)
//     cmksprent1: Node | null = null;
//     @property(Node)
//     cmkslines1: Node | null = null;
//     @property(Node)
//     cmksprent2: Node | null = null;
//     @property(Node)
//     cmkslines2: Node | null = null;
//     @property(Node)
//     sjfitem: Node | null = null;
//     @property(Label)
//     labskec: Label | null = null;
//     @property(Label)
//     labskec2: Label | null = null;
//    // LIFE-CYCLE CALLBACKS:
//    // onLoad () {}
//     start () {
//         this.ejclose.node.on(Node.EventType.TOUCH_END, this.clsoedk, this);
//         this.jrbget1.node.on(Node.EventType.TOUCH_END, this.ocosget1, this);
//         this.jrbget2.node.on(Node.EventType.TOUCH_END, this.ocosget2, this);
//         this.bfbget.node.on(Node.EventType.TOUCH_END, this.onfebget, this);
//         this.bcoy.node.on(Node.EventType.TOUCH_END, this.onbcoy, this);
//         ExternalFun.getEventCenter().on("MSG_SHAREINFO_RESULT",this.feshoreResult,this);
//         this.createItems();
//     }
//     onfebget(){
//         var content = `Join me in ${GlobalUserItem.gameName}and play to win more`;
//         var shareInfo = HallDataMgr.getInstance().shareInfo;
//         var url = shareInfo.wShareUrl;
//         MultiPlatform.getInstance().FaceBookShareURL(url,content);
//     }
//     onbcoy(){
//         // var shareInfo = HallDataMgr.getInstance().shareInfo;
//         // var url = shareInfo.wShareUrl;
//         // MultiPlatform.getInstance().copyToClipboard(url);
//         // ExternalFun.getToastLayer().showToast(1.5,GlobalLanText.getStr("shareTLayer_str1"));
//     }
//     feshoreResult(data){
//         // var shareInfo = HallDataMgr.getInstance().shareInfo;
//         this.createItems();
//     }
//     // shareReardResult(data:CMD_GetShareRewordResult){
//     //     var layer = PersistRootMgr.getInstance().addRwardListPre();
//     //     var laysp = layer.getComponent(rwdList);
//     //     laysp.createList(data);
//     //     ExternalFun.getEventCenter().emit("MSG_UPDATE_WEATH");
//     //     this.createItems();
//     // }
//     protected onDisable(): void {
//         ExternalFun.getEventCenter().targetOff(this);
//     }
//     ocosget1(ev){
//         log("ocosget1");
//         var target =  ev.target;
//         var but = target.getComponent(Button);
//         if(!but.interactable)return;
//         //HallFrame.getInstance().sendGainInvite(1);
//     }
//     ocosget2(ev){
//         log("ocosget2");
//         var target =  ev.target;
//         var but = target.getComponent(Button);
//         if(!but.interactable)return;
//        // HallFrame.getInstance().sendGainInvite(2);
//     }
//     clsoedk(){
//         this.node.removeFromParent();
//     }
//     getReReward(Conf,RewardStep,Target){
//         let statuslist = [];
//         for(let i=0;i<Conf.length;i++){
//             var lmnun = Math.floor(Conf[i]);
//             let status = "";
//             if(lmnun<=RewardStep){
//                 status = "hasgain";
//             }else if(lmnun>RewardStep&&lmnun<Target){
//                 status = "egain";
//             }else if(lmnun>=Target){
//                 status = "nogain"
//             }
//             statuslist.push(status);
//         }
//         return statuslist;
//     }
    
//     insfitnit(){
//         for(let i=0;i<this.cmksprent1.children.length;i++){
//         var itm = this.cmksprent1.children[i];
//         var itmsp = itm.getComponent(ShaGainItem);
//         itmsp.initStatus("nogain","");
//         }
//         for(let i=0;i<this.cmkslines1.children.length;i++){
//         var chl = this.cmkslines1.children[i];
//         chl.children[0].active = false;
//         chl.children[1].active = false;
//         }
//         for(let i=0;i<this.cmksprent2.children.length;i++){
//         var itm = this.cmksprent2.children[i];
//         var itmsp = itm.getComponent(ShaGainItem);
//         itmsp.initStatus("nogain","");
//         }
//         for(let i=0;i<this.cmkslines2.children.length;i++){
//         var chl = this.cmkslines2.children[i];
//         chl.children[0].active = false;
//         chl.children[1].active = false;
//         }
//     }
//     updateBtnGets(){
//         var shareInfo = HallDataMgr.getInstance().shareInfo;
//         if(!shareInfo){
//             this.jrbget1.interactable = false;
//             this.jrbget2.interactable = false;
//             return;
//         }

//         var persionConf = shareInfo.szPersonNodes.split(';');
//         var persionRewardStep = shareInfo.PersonRewordStep;//领取充值状态
//         var PersonTarget = shareInfo.PersonTarget;//未领取和其他状态判断
//         var statusList = this.getReReward(persionConf,persionRewardStep,PersonTarget);
//         var bolget1 = false;
//         for(let i=0;i<statusList.length;i++){
//             if(statusList[i] == "egain"){
//                 bolget1 = true;
//                 break;
//             }
//         }
//         this.jrbget1.interactable = bolget1;

//         var bolget2 = false;
//         var payConf = shareInfo.szPayNodes.split(';');
//         var payRewardStep = shareInfo.PayRewordStep;//领取充值状态
//         var payTarget = shareInfo.PayTarget;//未领取和其他状态判断
//         var paystatusList = this.getReReward(payConf,payRewardStep,payTarget);
//         for(let i=0;i<paystatusList.length;i++){
//             if(paystatusList[i] == "egain"){
//                 bolget2 = true;
//                 break;
//             }
//         }
//         this.jrbget2.interactable = bolget2;
//     }
//     createItems(){
//         this.insfitnit();
//         this.updateBtnGets();
//         var shareInfo = HallDataMgr.getInstance().shareInfo;
//         if(!shareInfo)return;
//         var persionConf = shareInfo.szPersonNodes.split(';');
//         var persionRewardStep = shareInfo.PersonRewordStep;//领取充值状态
//         var PersonTarget = shareInfo.PersonTarget;//未领取和其他状态判断
//         var statusList = this.getReReward(persionConf,persionRewardStep,PersonTarget);
//         for(let i=0;i<this.cmksprent1.children.length;i++){
//             var itm = this.cmksprent1.children[i];
//             var itmsp = itm.getComponent(ShaGainItem);
//             itmsp.initStatus(statusList[i],persionConf[i]);
//         }
//         for(let i=0;i<this.cmkslines1.children.length;i++){
//             var chl = this.cmkslines1.children[i];
//             let status = statusList[i+1];
//             if(status == "hasgain" || status == "egain"){
//                 chl.children[0].active = false;
//                 chl.children[1].active = true;
//             }else{
//                 chl.children[0].active = true;
//                 chl.children[1].active = false;
//             }
//         }

//         this.createItems2();
//         this.labskec.string = shareInfo.szPersonTargetNote;
//         this.labskec2.string = shareInfo.szPayTargetNote;
//     }
//     createItems2(){
//         var shareInfo = HallDataMgr.getInstance().shareInfo;
//         if(!shareInfo)return;
//         var payConf = shareInfo.szPayNodes.split(';');
//         var payRewardStep = shareInfo.PayRewordStep;//领取充值状态
//         var payTarget = shareInfo.PayTarget;//未领取和其他状态判断
//         var paystatusList = this.getReReward(payConf,payRewardStep,payTarget);
//         for(let i=0;i<this.cmksprent2.children.length;i++){
//             var itm = this.cmksprent2.children[i];
//             var itmsp = itm.getComponent(ShaGainItem);
//             itmsp.initStatus(paystatusList[i],payConf[i]);
//         }
//         for(let i=0;i<this.cmkslines2.children.length;i++){
//             var chl = this.cmkslines2.children[i];
//             let status = paystatusList[i+1];
//             if(status == "hasgain" || status == "egain"){
//                 chl.children[0].active = false;
//                 chl.children[1].active = true;
//             }else{
//                 chl.children[0].active = true;
//                 chl.children[1].active = false;
//             }
//         }
//     }
//    // update (dt) {}
// }

