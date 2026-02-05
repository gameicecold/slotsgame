
/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
import { _decorator } from "cc";
import { ExternalFun } from "../../../Script/External/ExternalFun";
import { commonResource } from "../../../Script/Game/Common/ResourceBase";


const {ccclass, property} = _decorator;

@ccclass("SlotsResourceMgr")
export class SlotsResourceMgr extends commonResource {
    // onLoad () {}

    start () {
        ExternalFun.ResourceSp = this;
    }

    public getFaceAltasFrame(index){
        return super.getFaceAltasFrame(index);
    }
    getQuickWordFrame(index){
        return super.getQuickWordFrame(index);
    }
    getGiftFrame(index){
        return super.getGiftFrame(index);
    }

    getCardName(index){
        var spriteName = "ddzPoker"+index;
        var spriteFrame;
        if (this.cardAltas) {
            spriteFrame =  this.cardAltas.getSpriteFrame(spriteName);
        }
        return spriteFrame;
    }
    getCardFrame(name){
        var spriteFrame = this.cardAltas.getSpriteFrame(name);
        return spriteFrame;
    }

    // update (dt) {}
}
