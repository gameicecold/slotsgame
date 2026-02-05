// import { _decorator, Component, Node, Button, Label, EditBox, ToggleContainer, sys, Toggle, log, instantiate, v3 } from 'cc';
// const {ccclass, property} = _decorator;

// import { ExternalFun } from "../../../../Script/External/ExternalFun";
// import { GlobalUserItem } from "../../../../Script/Model/GlobalUserItem";
// import SceneManager from "../../../../Script/Model/SceneManager";
// import { HallDataMgr } from "../External/HallDataMgr";
// // import { tagTransferChildItem } from "../Head/CMD_HallFrame"; 
// // import { HallFrame } from "../Model/HallFrame";
// import { WiTranLaHisItem } from "./WiTranLaHisItem";
// import { GlobalLanText } from "../../../../Script/Lan/GlobalLanText";

// @ccclass('WiTranLa')
// export class WiTranLa extends Component {
//     @property(Node)
//     intefc1: Node | null = null;
//     @property(Node)
//     intefc2: Node | null = null;
//    // @property(cc.Button)
//    // btrsfer: cc.Button = null;
//     @property(Button)
//     btsendrsfer: Button | null = null;
//     @property(Button)
//     btOpenHistory: Button | null = null;
//     @property(Button)
//     bclose: Button | null = null;
//     @property(Button)
//     btcloseHistory: Button | null = null;
//    // @property(cc.Button)
//    // bcloseifc2: cc.Button = null;
//     @property(Label)
//     lblban: Label | null = null;
//     @property(Label)
//     lbltrans: Label | null = null;
    
//    // @property(cc.RichText)
//    // lbltranlmt: cc.RichText = null;
//    // @property(cc.RichText)
//    // lblrecivlmt: cc.RichText = null;
//     @property(EditBox)
//     abacct: EditBox | null = null;
//     @property(EditBox)
//     ebamount: EditBox | null = null;
//     @property(Node)
//     historyNode: Node | null = null;
//     @property(Node)
//     historyItem: Node | null = null;
//     @property(Node)
//     histItemParent: Node | null = null;
//     @property(Label)
//     lblpage: Label | null = null;
//     @property(Button)
//     btnpre: Button | null = null;
//     @property(Button)
//     btnnext: Button | null = null;
//     @property(ToggleContainer)
//     onToglctain: ToggleContainer | null = null;
//    // onLoad () {}
//     start () {
//         this.addEvent();
//         // this.intefc1.active = true;
//         // this.intefc2.active = false;
//         this.initdk();
//         var aad = sys.localStorage.getItem("tran_accont");
//         if(aad)
//         this.abacct.string = aad;
//         this.intictcontain();
//         // HallFrame.getInstance().sendGetTransferInfo();
//         // HallFrame.getInstance().sendTransferList(0,2);
//     }
//     addEvent(){
//        // this.btrsfer.node.on(cc.Node.EventType.TOUCH_END, this.onTrafer, this);
//         this.btsendrsfer.node.on(Node.EventType.TOUCH_END, this.onsendTrafer, this);
//         this.btOpenHistory.node.on(Node.EventType.TOUCH_END, this.onOpenHistory, this);
//         this.bclose.node.on(Node.EventType.TOUCH_END, this.onclose, this);
//         this.btcloseHistory.node.on(Node.EventType.TOUCH_END, this.oncloseHistory, this);
//         this.btnpre.node.on(Node.EventType.TOUCH_END, this.onpreve, this);
//         this.btnnext.node.on(Node.EventType.TOUCH_END, this.onnext, this);
//        // this.bcloseifc2.node.on(cc.Node.EventType.TOUCH_END, this.oncloseInfc2, this);
//         ExternalFun.getEventCenter().on("MSG_TrasferInfo_RESULT",this.onMsgTranskf,this);
//         ExternalFun.getEventCenter().on("MSG_TrasferSuccess_RESULT",this.onMsgTranskfSuccess,this);
//        // ExternalFun.getEventCenter().on("MSG_TrasferRecord",this.onRecordList,this);
//     }
    
//     protected onDisable(): void {
//         ExternalFun.getEventCenter().targetOff(this);
//     }
//     onOpenHistory(){
//         this.historyNode.active = true;
//         this.intefc2.active = false;
//         var prent = this.onToglctain.node;
//         for (let i = 0; i < prent.children.length; i++) {
//             if(i+1 == this._tgtype){
//                 var pre = prent.children[i];
//                 var toggle = pre.getComponent(Toggle);
//                 toggle.check(); //此物有毒
//                // toggle.isChecked
//             }
//         }
//         this.onToglctain.toggleItems
//     }
//     oncloseHistory(){
//         this.historyNode.active = false;
//         this.intefc2.active = true;
//     }
//     intictcontain(){
//        // var prent = this.onToglctain.node;
//        // for (let i = 0; i < prent.childrenCount; i++) {
//        //     var pre = prent.children[i];
//        //     var toggle = pre.getComponent(cc.Toggle);
//        //     if (toggle) {
//        //         var checkEventHandler = new cc.Component.EventHandler();
//        //         checkEventHandler.target = this.node; // 这个 node 节点是你的事件处理代码组件所属的节点
//        //         checkEventHandler.component = "WiTranLa"
//        //         checkEventHandler.handler = "onToggleKindType";
//        //         checkEventHandler.customEventData = "";
//        //         toggle.checkEvents.push(checkEventHandler);
//        //     }

//        //     if (i == 0) {
//        //         toggle.check();
//        //     }

//        // }
//         var checkEventHandler = new Component.EventHandler();
//         checkEventHandler.target = this.node; // 这个 node 节点是你的事件处理代码组件所属的节点
//         checkEventHandler.component = "WiTranLa"
//         checkEventHandler.handler = "onToggleKindType";
//         checkEventHandler.customEventData = "";
//         this.onToglctain.checkEvents.push(checkEventHandler);

//     }
//     private _tgtype = 1;//1出账 2入账
//     private _curPage = 1;
//     onToggleKindType(event){
//         log("faewt");
//         var node: Node = event.target;
//         if(event.target.name == "toggle_tran"){
//             this._tgtype =1;
//         }else if(event.target.name == "toggle_receive"){
//             this._tgtype = 2;
//         }
//         this._curPage = 1;
//         this.inticz(this._tgtype);
//     }
//     inticz(tgtype){
//         SceneManager.getInstance().showWaitLayer(10);
//         if(this._tgtype == 1){
//            // HallFrame.getInstance().sendTransferList(this._curPage,1);
//         }else{
//            // HallFrame.getInstance().sendTransferList(this._curPage,2);
//         }
//     }
//     onpreve(){
//         if(!this.btnpre.interactable)return;
//         if(this._curPage <= 1){
//             return;
//         }
//         this._curPage--;
//        // this.initbtnpre();
//         this.inticz(this._tgtype);
//     }
//     onnext(){
//         if(!this.btnnext.interactable)return;
//         var AllPageCount = HallDataMgr.getInstance().OrderListHead.AllPageCount;
//         if(this._curPage>=AllPageCount)return;
//         this._curPage++;
//        // this.initbtnpre();
//         this.inticz(this._tgtype);
//     }
//     initbtnpre(){
//         this.btnpre.interactable = false;
//         this.btnpre.interactable = false;
//         this.lblpage.string = `0/0`;
//         if(!HallDataMgr.getInstance().OrderListHead){
//             return;
//         }
//         if(this._curPage <=1){
//             this.btnpre.interactable = false;
//         }else{
//             this.btnpre.interactable = true;
//         }
//         var ordl = HallDataMgr.getInstance().OrderListHead;
//         var AllPageCount = ordl.AllPageCount;
//         if(this._curPage>=AllPageCount){
//             this.btnnext.interactable = false;
//         }else{
//             this.btnnext.interactable = true;
//         }

//         if(ordl.AllPageCount == 0){
//             this.lblpage.string = `0/0`;
//         }else{
//             this.lblpage.string = `${this._curPage}/${ordl.AllPageCount}`
//         }
//     }
//     // onRecordList(arr:Array<tagTransferChildItem>){
//     //     SceneManager.getInstance().hideWaitLayer();
//     //     this.histItemParent.removeAllChildren();
//     //     for(let i=0;i<arr.length;i++){
//     //         var pre = instantiate(this.historyItem);
//     //         this.histItemParent.addChild(pre);
//     //         pre.active = true;
//     //         pre.setPosition(v3());
//     //         var itemsp = pre.getComponent(WiTranLaHisItem);
//     //         itemsp.initdata(arr[i]);
//     //     }
//     //     this.initbtnpre();
//     // }
//    // oncloseInfc2(){
//    //     this.intefc1.active = true;
//    //     this.intefc2.active = false;
//    // }
//     onMsgTranskf(data){
//         this.initdk();
//     }
//     onMsgTranskfSuccess(data){
//         this.initdk();
//         ExternalFun.getToastLayer().showToast(2,GlobalLanText.getStr("witranLa_str1"));
//         ExternalFun.getEventCenter().emit("MSG_UPDATE_WEATH");

//         sys.localStorage.setItem("tran_accont",this.abacct.string);
//     }
//     initdk(){
//        // var str = `Congratulations！<size=30><color=#78FF78> ${arr[0]}</c></size> win <size=30><color=#FFED74>${arr[1]}</c></size>，in room <size=30><color=#57FFF1>${arr[2]}</c></size>`;

//        // var CMD_GetUserTransferInfo = HallDataMgr.getInstance().CMD_GetUserTransferInfo;
//         this.lblban.string = ""+GlobalUserItem.lUserScore;
//        // this.lbltranlmt.string = `<color=#fffdc6>${CMD_GetUserTransferInfo.TodayTransfer}/</c><color=#78FF78>${CMD_GetUserTransferInfo.DayTransferLimit}</c>`;
//        // this.lblrecivlmt.string = `<color=#fffdc6>${CMD_GetUserTransferInfo.TodayReceive}/</c><color=#78FF78>${CMD_GetUserTransferInfo.DayReceiveLimit}</c>`;
//         var num = GlobalUserItem.lUserInsure;
//         this.lbltrans.string = ""+num;
//     }
//    // onTrafer(){
//    //     this.intefc1.active = false;
//    //     this.intefc2.active = true;
//    // }
//     onsendTrafer(){
//         if(!this.abacct.string || !this.ebamount.string){
//             ExternalFun.getToastLayer().showToast(2,GlobalLanText.getStr("witranLa_str2"));
//             return;
//         }
//         var gameid = parseInt(this.abacct.string);
//         var num = parseInt(this.ebamount.string);

//         var skfke = GlobalLanText.getStr("witranLa_string1")+`${num}`+ GlobalLanText.getStr("witranLa_string2") +`${gameid}`;
//         ExternalFun.getTipLayer().showDoubleBut(skfke,()=>{
//            // HallFrame.getInstance().sendTransfer(gameid,num);
//         },2);
//     }
//     onclose(){
//         this.node.removeFromParent();
//     }
//    // update (dt) {}
// }
