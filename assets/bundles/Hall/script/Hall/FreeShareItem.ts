import { _decorator, Component, Label } from 'cc';
const {ccclass, property} = _decorator;

import { GlobalUserItem } from "../../../../Script/Model/GlobalUserItem";
// import { tagSharePddChildItem } from "../Head/CMD_HallFrame";
// // 拼多多分享列表的分享项

@ccclass('FreeShareItem')

export class FreeShareItem extends Component {

    @property(Label)
    lblnum: Label = null;
    @property(Label)
    lbltime: Label = null;
    @property(Label)
    lblstatus: Label = null;
    @property(Label)
    lblbos: Label = null;
    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start () {

    }

    initData(data:any){
        this.lblnum.string = "" +data.gameID;
        this.lbltime.string = data.time;
        this.lblstatus.string = data.state
        // if(data.Status == 0){
        //     this.lblstatus.string = "invalid";
        // }else{
        //     this.lblstatus.string = "valid";
        // }
        this.lblbos.string = GlobalUserItem.getCurrentTagStr()+data.bonus;
    }

    // update (dt) {}
}
