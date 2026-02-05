import { _decorator, Component, Node, Label, Sprite,UIOpacity } from 'cc';
const {ccclass, property} = _decorator;

import { tagSignInReward } from "../../Head/CMD_DailyBonus";
import { DailyBonusFrame } from "../../Model/DailyBonusFrame";
import { GlobalLanText } from "../../../../../Script/Lan/GlobalLanText";

@ccclass('DailySignItem')

export class DailySignItem extends Component {

    @property(Node)
    bg_signNode: Node = null;
    @property(Node)
    bg_CompleteNode: Node = null;
    @property(Label)
    lab_day: Label = null;
    @property(Label)
    lab_score: Label = null;
    @property(Node)
    iconClone: Node = null;
    @property(Sprite)
    icon: Sprite = null;
    @property(Node)
    btnSign: Node = null;

    private _signInfo:tagSignInReward = null;
    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start () {
        
        // ExternalFun.getEventCenter().on("MSG_UPDATE_WEATH",this.getDailySignReward,this);

    }

    // onDisable(){
    //     ExternalFun.getEventCenter().targetOff(this);
    // }

    initData(data){
        this._signInfo = data.sginInfo;
        this.setSign(data.signType);
        this.setDay(data.dayIndex);
        this.setScore(data.score);
        this.setIcon(data.iconIndex);
    }

    //0没到签到天 1能签到 2已签到
    setSign(signType){
        if(signType == 0){
            this.bg_signNode.getComponent(UIOpacity).opacity = 180; 
            this.bg_CompleteNode.active = false;
            this.icon.node.active = true;
            this.btnSign.active = false;
        }else if(signType == 1){
            this.bg_signNode.getComponent(UIOpacity).opacity = 255; 
            this.bg_CompleteNode.active = false;
            this.icon.node.active = true;
            this.btnSign.active = true;
        }else if(signType == 2){
            this.bg_signNode.getComponent(UIOpacity).opacity = 180; 
            this.bg_CompleteNode.active = true;
            this.icon.node.active = false;
            this.btnSign.active = false;
        }
    }
    setDay(day){
        this.lab_day.string = GlobalLanText.getStr("dailySignItem_string1") + day;
    }
    setScore(score){
        this.lab_score.string = "" + score;
    }
    setIcon(dayNum){
        var sprite = this.iconClone.children[dayNum].getComponent(Sprite);
        this.icon.spriteFrame = sprite.spriteFrame;
    }
    onClickSign(){
        DailyBonusFrame.getInstance().sendSign();
    }

    // update (dt) {}
}
