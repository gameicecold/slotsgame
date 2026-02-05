// // Learn TypeScript:
// //  - https://docs.cocos.com/creator/manual/en/scripting/typescript.html
// // Learn Attribute:
// //  - https://docs.cocos.com/creator/manual/en/scripting/reference/attributes.html
// // Learn life-cycle callbacks:
// //  - https://docs.cocos.com/creator/manual/en/scripting/life-cycle-callbacks.html

import { _decorator, Component, instantiate, Label, log, Node, ScrollView } from 'cc';
const {ccclass, property} = _decorator;

import { AudioPlay } from "../../../../Script/External/AudioPlay";
import { GlobalUserItem } from "../../../../Script/Model/GlobalUserItem";
import { PublicDefine } from "../../../../Script/Model/PublicDefine";
import SceneManager from "../../../../Script/Model/SceneManager";
import { HttpMgr } from "../../../../Script/Net/HttpMgr";
import ShopRecordItem from "./ShopRecordItem";
import { GlobalLanText } from "../../../../Script/Lan/GlobalLanText";

@ccclass('ShopRecordOrderLayer')
export default class ShopRecordOrderLayer extends Component {
    @property(Node)
    closeBtn: Node | null = null;
    @property(Node)
    orderItem_per: Node | null = null;
    @property(ScrollView)
    orderList:ScrollView | null = null;
    @property(Node)
    recordTip:Node | null = null;
    @property(Node)
    userId:Node | null = null;
   // LIFE-CYCLE CALLBACKS:
   // onLoad () {}
    start () {
        this.closeBtn.on(Node.EventType.TOUCH_END, this.btnCallBack, this);
       // this.rChargeClose.on(Node.EventType.TOUCH_END, this.btnCallBack, this);
        this.reqRecordData()
    }
    btnCallBack(event){
        let tg = event.target
        if(tg == this.closeBtn){
            AudioPlay.getInstance().playWindowSound(0);
            this.node.removeFromParent();
        }
    }
    reqRecordData(){
        let param = []
        param.push("userId=" + GlobalUserItem.dwUserID)
        param.push("token=" + GlobalUserItem.szDynamicPass)

        SceneManager.getInstance().showWaitLayer(10);
        HttpMgr.getInstance().sendRequest_fastGet(GlobalUserItem.sPayDomain + "record/listDate", param.join("&"),(err, info)=>{
            SceneManager.getInstance().hideWaitLayer()
            if(!err && info){
                log("[reqRecordData] info", info)
                this.initData(info["data"])
            }else{
                log("not found shop record info")
            }
        })
    }
    initData(data){
        if(!data)
            return
        this.userId.getComponent(Label).string = GlobalLanText.getStr("shopRecordOrderLayer_string1")+`${data.gameID})`
        this.recordTip.active = data.list.length == 0

        for (let index = 0; index < data.list.length; index++) {
            let ditm = data.list[index]
            let pre = instantiate(this.orderItem_per)
            pre.getComponent(ShopRecordItem).initRecordInfo(ditm)
            this.orderList.content.addChild(pre)

        }

    }
   // update (dt) {}
}
