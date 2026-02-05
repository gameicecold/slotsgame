// // import { JZGame } from "../../../proto/hallServer";

import { _decorator, Component, Label, Node, Button, log } from 'cc';
const {ccclass, property} = _decorator;


import { BaseFrame } from "../../../../../Script/BaseFrame";
import { ExternalFun } from "../../../../../Script/External/ExternalFun";
import { GlobalUserItem } from "../../../../../Script/Model/GlobalUserItem";
// import { JZGame } from "../../../proto/hallServer";
import { HallDataMgr } from "../../External/HallDataMgr";
import { CMD_Hall_Define } from "../../Head/CMD_Hall_Define";
import { GlobalLanText } from "../../../../../Script/Lan/GlobalLanText";

@ccclass('Yhitem')
export class yhitem extends Component {

    @property(Label)
    labName: Label = null;
    @property(Label)
    labCardID: Label = null;

    @property(Node)
    veriTag: Node = null;
    @property(Node)
    noveriTag: Node = null;

    @property(Button)
    butDel: Button = null;


    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start () {
        this.addEvent();
    }

    private _data = null;
    initData(data){
        this._data = data;
        var isChecked = data.cbAuth?true:false;
        this.veriTag.active = isChecked;
        this.noveriTag.active = !isChecked;
        if(this._type == JZGame.KycType.BANK){
            this.labName.string = data.HolederName;
            this.labCardID.string = data.CardNum;
        }else{
            this.labName.string = data.HolederName;
            this.labCardID.string = data.Account;
        }
    }
    private _type = null;
    setType(type){
        this._type = type;
    }

    addEvent(){
        this.butDel.node.on(Node.EventType.TOUCH_END, this.onClickDel, this);
    }

    onClickDel(){
        ExternalFun.getTipLayer().showTip(GlobalLanText.getStr("yhitem_tip1"),()=>{
            this.deleteItem();
        },2);
    }

    deleteItem(){
        log("haltisdl");
        // let KycBind = null;
        // if(this._type == JZGame.KycType.BANK){
        //     var bankname = this._data.BankName;
        //     var cardnum = this._data.CardNum;
        //     var fullname = this._data.HolederName;
        //     var ifsc = this._data.Ifsc;
        //     var map = Object.create(null);
        //     map.bindid = this._data.ID.toString();
        //     map.bankname = bankname;
        //     map.cardnum = cardnum;
        //     map.fullname = fullname;
        //     map.ifsc = ifsc;
        //     var utype = JZGame.KycType.BANK;
        //     KycBind = {
        //         bindType: utype,
        //         action: JZGame.ActionTpye.DELETE,
        //         UserID:  GlobalUserItem.dwUserID,
        //         package: GlobalUserItem.androidpackageName,
        //         channel: GlobalUserItem.channelCode,
        //         checked:false,
        //         kv: map,
        //     }
            
        // }else{
        //     var account = this._data.Account;
        //     var fullname = this._data.HolederName;
        //     var utype = JZGame.KycType.UPI;

        //     var map = Object.create(null);
        //     map.bindid = this._data.ID.toString();
        //     map.account = account;
        //     map.fullname = fullname;
        //     KycBind = {
        //         bindType: utype,
        //         action: JZGame.ActionTpye.DELETE,
        //         UserID:  GlobalUserItem.dwUserID,
        //         package: GlobalUserItem.androidpackageName,
        //         channel: GlobalUserItem.channelCode,
        //         checked:false,
        //         kv: map,
        //     }
        // }
        // let msg = JZGame.KycBind.create(KycBind);
        // let buffer = JZGame.KycBind.encode(msg).finish();//编码
        // //Uint8Array 转 ArrayBuffer
        // let data = buffer.buffer.slice(buffer.byteOffset, buffer.byteOffset + buffer.byteLength);
        // BaseFrame.getInstance().SendData2(CMD_Hall_Define.MDM_LOGIC_LOGON, CMD_Hall_Define.SUB_BIND_THIRDPART, data, data.byteLength);
    }

    // message UserBankInfo
    // {
    //     string BankName=1;
    //     string CardNum=2;
    //     string HolederName=3;
    //     string Ifsc=4;
    //     bool cbAuth=5;
    //     int32 ID=7;
    // }

    // message UserPanCardInfo
    // {
    //     string Name=1;
    //     string PanNumber=2;
    //     string DateofBirth=3;
    //     bool cbAuth=4;
    //     int32 ID=7;
    // }

    // message UserUPIInfo
    // {
    //     string HolederName=1;
    //     string Account=2;
    //     string DateofBirth=3;
    //     bool cbAuth=4;
    //     int32 ID=7;
    // }

    // update (dt) {}
}
