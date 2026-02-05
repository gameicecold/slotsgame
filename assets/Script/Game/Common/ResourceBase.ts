/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
import { Component, SpriteAtlas, _decorator } from "cc";
const {ccclass, property} = _decorator;

@ccclass("commonResource")
export class commonResource extends Component {

    @property(SpriteAtlas)
    faceAltas: SpriteAtlas = null;
    @property(SpriteAtlas)
    quickwordAltas: SpriteAtlas = null;
    @property(SpriteAtlas)
    giftAltas: SpriteAtlas = null;

    @property(SpriteAtlas)
    cardAltas: SpriteAtlas = null;

    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start () {
        //ExternalFun.ResourceSp = this;
        
    }
    // constructor (a) {
    //     super();
	// }
    
   public getFaceAltasFrame(index){
        if(index<2)index =2;
        var spriteName = "face_icon"+index;
        var spriteFrame = this.faceAltas.getSpriteFrame(spriteName);
        return spriteFrame;
    }
    getQuickWordFrame(index){
        var spriteName = "chat_txt_"+index;
        var spriteFrame = this.quickwordAltas.getSpriteFrame(spriteName);
        return spriteFrame;
    }
    getGiftFrame(index){
        var spriteName = "gift_"+index;
        var spriteFrame = this.giftAltas.getSpriteFrame(spriteName);
        return spriteFrame;
    }

    getCardName(index){
        var spriteName = "ddzPoker"+index;
        var spriteFrame = this.cardAltas.getSpriteFrame(spriteName);
        return spriteFrame;
    }
    getCardFrame(name){
        var spriteFrame = this.cardAltas.getSpriteFrame(name);
        return spriteFrame;
    }
}
