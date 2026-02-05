// // Learn TypeScript:
// //  - https://docs.cocos.com/creator/manual/en/scripting/typescript.html
// // Learn Attribute:
// //  - https://docs.cocos.com/creator/manual/en/scripting/reference/attributes.html
// // Learn life-cycle callbacks:
// //  - https://docs.cocos.com/creator/manual/en/scripting/life-cycle-callbacks.html

import { _decorator, Component, Label } from 'cc';
const {ccclass, property} = _decorator;

// import { tagTransferChildItem } from "../Head/CMD_HallFrame";
import { GlobalLanText } from "../../../../Script/Lan/GlobalLanText";

@ccclass('WiTranLaHisItem')
export class WiTranLaHisItem extends Component {
    @property(Label)
    lblgid: Label | null = null;
    @property(Label)
    lblnname: Label | null = null;
    @property(Label)
    lblamount: Label | null = null;
    @property(Label)
    lblstatus: Label | null = null;
    @property(Label)
    lbltime: Label | null = null;
   // LIFE-CYCLE CALLBACKS:
   // onLoad () {}
    start () {

    }
    private _data = null;
    // initdata(data:tagTransferChildItem){
    //     this._data = data;
    //     this.lblgid.string = ""+data.dwGameID;
    //     this.lblnname.string = ""+data.szNickName;
    //     this.lblamount.string = ""+data.Score;
    //     if(data.Status == 0){
    //         this.lblstatus.string = GlobalLanText.getStr("witranLaHisItem_string1")//"Transaction";
    //     }else if(data.Status == 1){
    //         this.lblstatus.string = GlobalLanText.getStr("witranLaHisItem_string2")//"Failed";
    //     }else if(data.Status == 2){
    //         this.lblstatus.string = GlobalLanText.getStr("witranLaHisItem_string3")//"Success";
    //     }
    //     this.lbltime.string = ""+data.szTime;


    // }
   // update (dt) {}
}