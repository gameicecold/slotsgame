import { _decorator, Component, Label, Sprite } from 'cc';
const {ccclass, property} = _decorator;

import { ExternalFun } from "../../../../Script/External/ExternalFun";
import { HallDataMgr } from "../External/HallDataMgr";

@ccclass('RwdLItem')
export class rwdLItem extends Component {
    
    @property(Label)
    gnumold: Label | null = null;
    @property(Label)
    fename: Label | null = null;
    @property(Sprite)
    ocni: Sprite | null = null;
   // onLoad () {}
    start () {

    }
    intData(gol,type){

       // this.gnumold.string = ""+gol;

       // var tname = HallDataMgr.getInstance().getRewardNameByType2(type);
       // let bundle = cc.assetManager.getBundle('Hall');
       // var spriteFrame =  ExternalFun.getSingleSpriteFrame("badiIcon/cricleFun/" + tname, bundle);
       // this.ocni.spriteFrame = spriteFrame;
    }
   // update (dt) {}
}
