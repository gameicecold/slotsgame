import { _decorator, Component, Label, Node } from 'cc';
const {ccclass, property} = _decorator;

@ccclass('DailySignOldItem')

export class DailySignOldItem extends Component {

    @property(Label)
    lab_index: Label = null;
    @property(Label)
    lab_dec: Label = null;

    @property(Node)
    selectNode: Node = null;
    @property(Node)
    statusNode: Node = null;
    @property(Node)
    itemBg: Node = null;

    // LIFE-CYCLE CALLBACKS:
    private _data = {};

    // onLoad () {}

    start () {

    }

    setData(data){
        this._data = data;
    }

    setLabIndex(index){
        this.lab_index.string = ""+index;
    }

    setDayNum(num){
        this.lab_index.string = ""+num;
    }
    
    //已经签到 错过 未签到
    setStatus(statues){
        var hasSign = this.statusNode.getChildByName("hasSign");
        var expired = this.statusNode.getChildByName("expired");
        var nosign = this.statusNode.getChildByName("nosign");
        if(statues == "hasSign"){
            hasSign.active = true;
            expired.active = false;
            nosign.active = false;
            this.itemBg.active = true;
        }else if(statues == "expired"){
            hasSign.active = false;
            expired.active = true;
            nosign.active = false;
            this.itemBg.active = true;
        }else if(statues == "nosign"){
            hasSign.active = false;
            expired.active = false;
            nosign.active = true;
            this.itemBg.active = false;
        }else if(statues == "canSign"){
            hasSign.active = false;
            expired.active = false;
            nosign.active = false;
            this.itemBg.active = true;
        }
        nosign.active = statues == "nosign"?true:false;
        this.selectNode.active = statues == "canSign"?true:false;
    }

    // update (dt) {}
}
