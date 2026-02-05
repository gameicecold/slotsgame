// // import { JZGame } from "../../../proto/hallServer";

import { _decorator, Component, ToggleContainer, Node, Button, EditBox, Toggle, log} from 'cc';
const {ccclass, property} = _decorator;

import { BaseFrame } from "../../../../../Script/BaseFrame";
import { ExternalFun } from "../../../../../Script/External/ExternalFun";
import { GlobalUserItem } from "../../../../../Script/Model/GlobalUserItem";
// import { JZGame } from "../../../proto/hallServer";
import { ZZRule } from "../../External/ZZRule";
import { CMD_Hall_Define } from "../../Head/CMD_Hall_Define";
import { GlobalLanText } from "../../../../../Script/Lan/GlobalLanText";

@ccclass('BandUPLayer')
export class BandUPLayer extends Component {

    @property(ToggleContainer)
    togroup: ToggleContainer = null;

    @property(Node)
    bNode: Node = null;
    @property(Node)
    upnode: Node = null;

    @property(Button)
    butSave: Button = null;
    @property(Button)
    btnclose: Button = null;

    @property(EditBox)
    holdnameEbox: EditBox = null;
    @property(EditBox)
    accountEbox: EditBox = null;

    @property(EditBox)
    banknameEbox: EditBox = null;
    @property(EditBox)
    accNumberEbox: EditBox = null;
    @property(EditBox)
    accholdnameEbox: EditBox = null;
    @property(EditBox)
    ifscbox: EditBox = null;
    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start () {
        this.addEvent();
        this.initEvent();
    }
    addEvent(){
        this.butSave.node.on(Node.EventType.TOUCH_END, this.onClickSave, this);
        this.btnclose.node.on(Node.EventType.TOUCH_END, this.onClickClose, this);
    }

    initEvent(){
        for(let i=0;i<this.togroup.node.children.length;i++){
            var cld = this.togroup.node.children[i];
            var tog = cld.getComponent(Toggle);
            if (tog) {
                var checkEventHandler = new Component.EventHandler();
                checkEventHandler.target = this.node; // 这个 node 节点是你的事件处理代码组件所属的节点
                checkEventHandler.component = "BandUPLayer"
                checkEventHandler.handler = "onToggleChange";
                checkEventHandler.customEventData = "";
                // toggle.checkEvents.push(checkEventHandler);
                this.togroup.checkEvents.push(checkEventHandler);
            }

        }
    }
    
    private _totype = 0;
    onToggleChange(event){
        this.bNode.active = false;
        this.upnode.active = false;
        if (event.target.name == "toggle1"){
            this.bNode.active = true;
            this._totype = 0;
        }else if(event.target.name == "toggle2"){
            this.upnode.active = true;
            this._totype = 1;
        }
    }

    onClickSave(){
        // log("efweew");
        // let KycBind = null;
        // if(this._totype == 0){
        //     var bankname = this.banknameEbox.string.trim();
        //     var cardnum = this.accNumberEbox.string.trim();
        //     var fullname = this.accholdnameEbox.string.trim();

        //     var checkName = ZZRule.bNumberCase(bankname);
        //     var checkaccNumber = ZZRule.bNumberCase(cardnum);
        //     // var checkfullname = ZZRule.bNumberCase(fullname);
        //     if(!checkName){
        //         ExternalFun.getToastLayer().showToast(1.5,GlobalLanText.getStr("bandUPLayer_str1"));
        //         return;
        //     }else if(!checkaccNumber){
        //         ExternalFun.getToastLayer().showToast(1.5,GlobalLanText.getStr("bandUPLayer_str2"));
        //         return;
        //     }

        //     var ifsc = this.ifscbox.string;
        //     var map = Object.create(null);
        //     map.bankname = bankname;
        //     map.cardnum = cardnum;
        //     map.fullname = fullname;
        //     map.ifsc = ifsc;
        //     var utype = JZGame.KycType.BANK;
        //     KycBind = {
        //         bindType: utype,
        //         action: JZGame.ActionTpye.UPDATE,
        //         UserID:  GlobalUserItem.dwUserID,
        //         package: GlobalUserItem.androidpackageName,
        //         channel: GlobalUserItem.channelCode,
        //         checked:false,
        //         kv: map,
        //         // KycType:JZGame.KycType.BANK,
        //     }

            
        // }else if(this._totype == 1){
        //     var see = this.holdnameEbox.string.trim();
        //     var ss2 = this.accountEbox.string.trim();
        //     // var checkHoldName = ZZRule.bNumberCase(see);
        //     var checkAccountNumber = ZZRule.bNumberCase(ss2);
        //     if(!checkAccountNumber){
        //         ExternalFun.getToastLayer().showToast(1.5,"please input correct account");
        //         return;
        //     }

        //     var utype = JZGame.KycType.UPI;
        //     var map = Object.create(null);
        //     // map.bindid = "he";
        //     map.account = ss2;
        //     map.fullname = see;
        //     KycBind = {
        //         bindType: utype,
        //         action: JZGame.ActionTpye.UPDATE,
        //         UserID:  GlobalUserItem.dwUserID,
        //         package: GlobalUserItem.androidpackageName,
        //         channel: GlobalUserItem.channelCode,
        //         checked:false,
        //         kv: map,
        //         // KycType:JZGame.KycType.BANK,
        //     }
        // }
        // let msg = JZGame.KycBind.create(KycBind);
        // let buffer = JZGame.KycBind.encode(msg).finish();//编码
        // //Uint8Array 转 ArrayBuffer
        // let data = buffer.buffer.slice(buffer.byteOffset, buffer.byteOffset + buffer.byteLength);
        // BaseFrame.getInstance().SendData2(CMD_Hall_Define.MDM_LOGIC_LOGON, CMD_Hall_Define.SUB_BIND_THIRDPART, data, data.byteLength);
        
    }

    onClickClose(){
        log("fewclose");
        this.node.active = false;
    }

    // update (dt) {}
}
