import { _decorator, Component, Label, Sprite, Node, assetManager } from 'cc';
const {ccclass, property} = _decorator;

import { ExternalFun } from "../../../../../Script/External/ExternalFun";
import { GlobalLanText } from "../../../../../Script/Lan/GlobalLanText";

@ccclass('DailySign30DaysItem')
export class DailySign30DaysItem extends Component {

    @property(Label)
    lab_index: Label = null;
    @property(Label)
    lab_dec: Label = null;
    @property(Sprite)
    icon: Sprite = null;
    @property(Sprite)
    gold_spr: Sprite = null;
    
    @property(Node)
    statusNode: Node = null;
    @property(Node)
    shadowNode: Node = null;
    @property(Node)
    itemBg: Node = null;



    private _data = {};
    // LIFE-CYCLE CALLBACKS:
    // onLoad () {}

    start () {

    }

    setData(data){
        this._data = data;
    }

    setLabIndex(index){
        this.lab_index.string = ""+index;
    }

    setLabDec(dec){
        this.lab_dec.string = dec;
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
    }
    //type普通和盲盒，Level盲盒等级
    setIcon(cbType,Level,statues){
        if(cbType == 0){
            this.gold_spr.node.active = true;
            this.icon.node.active =false;
        }else{
            this.gold_spr.node.active = false;
            this.icon.node.active =true;
            var openType = statues == "hasSign"?2:1;
            var levelName = `sign_level_${Level}_${openType}`;
            var sprName = "Client/Hall/Sign30days/"+levelName;
            let bundle = assetManager.getBundle('Hall');
            var spriteFrame = ExternalFun.getSingleSpriteFrame(sprName,bundle);
            this.icon.spriteFrame = spriteFrame;
        }
    }


    // update (dt) {}
}
