import { _decorator, Component, Sprite, Node, log, assetManager } from 'cc';
const {ccclass, property} = _decorator;

import { ExternalFun } from "../../../../../Script/External/ExternalFun";

@ccclass('DailySign7DaysItem')


export class DailySign7DaysItem extends Component {

    // @property(Label)
    // lab_index: Label = null;
    // @property(Label)
    // lab_dec: Label = null;
    // @property(Sprite)
    // icon: Sprite = null;
    // @property(Sprite)
    // gold_spr: Sprite = null;
    @property(Sprite)
    ddsaky: Sprite = null;
    @property(Node)
    selectNode: Node = null;
    @property(Node)
    statusNode: Node = null;
    @property(Node)
    itemBg: Node = null;

    // @property(Label)
    // lab_Vip1Get: Label = null;
    // @property(Label)
    // lab_Vip2Get: Label = null;
    // @property(Label)
    // lab_Vip3Get: Label = null;

    // onLoad () {}
    private _data = {};

    start () {

    }

    setData(data){
        this._data = data;
    }

    setLabIndex(index){
        // this.lab_index.string = ""+index;
    }

    setDayNum(num){
        // this.lab_index.string = ""+num;
    }
    
    //已经签到 错过 未签到
    setStatus(statues){
        log("hasSignhasSign")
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
            this.itemBg.active = true;
        }else if(statues == "canSign"){
            hasSign.active = false;
            expired.active = false;
            nosign.active = false;
            this.itemBg.active = true;
        }
        nosign.active = statues == "nosign"?true:false;
        this.selectNode.active = statues == "canSign"?true:false;
    }
    setsicon(stat,indez){
        var name = "";
        if(stat == "expired"){
            name = "mdob"
        }else{
            name = "mdoa"
        }
        name += indez;
        let bundle = assetManager.getBundle('Hall');
        var srpe = ExternalFun.getSingleSpriteFrame("kshall/sidgn/"+name,bundle);
        this.ddsaky.spriteFrame = srpe;
    }
   
}
