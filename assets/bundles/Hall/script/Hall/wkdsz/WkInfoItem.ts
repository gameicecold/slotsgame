import { _decorator, Component, Label, Sprite, Node, assetManager } from 'cc';
const {ccclass, property} = _decorator;

import { ExternalFun } from "../../../../../Script/External/ExternalFun";
import { HallDataMgr } from "../../External/HallDataMgr";

@ccclass('WkInfoItem')

export class WkInfoItem extends Component {

    @property(Label)
    cnnum: Label = null;

    @property(Sprite)
    erocon: Sprite = null;
    @property(Node)
    bgsd1: Node = null;
    @property(Node)
    bgsd2: Node = null;

    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start () {

    }

    condtype(type){

    }

    selabl(sdkf){
        this.cnnum.string = ""+sdkf;
    }
    setSPirt(type){
        var name = HallDataMgr.getInstance().getRewardNameByType(type);
        let bundle = assetManager.getBundle('Hall');
        var spriteFrame =  ExternalFun.getSingleSpriteFrame("kshall/siclrcle/" + name, bundle);
        this.erocon.spriteFrame = spriteFrame;
    }

    // update (dt) {}
}
