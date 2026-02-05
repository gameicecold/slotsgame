import { Tween, _decorator, sp, v2, v3 } from 'cc';
import { LBItem } from '../../Hall/script/Game/LB/LBItem';
const { ccclass, menu } = _decorator;

@ccclass('Fruit9XItem')
@menu('Game/Fruit9X/Item')
export class Fruit9XItem extends LBItem {

    setValue (_val: any, spineData: sp.SkeletonData, _bSpe: any) {
        this.node.scale = v3(0.9,0.9,0.9); 
        if(_val == 0) { 
            this.node.scale = v3(0.8,0.8,0.8); 
        } 
        this._value = _val; 
        this._bSpecial = _bSpe;
        this.normalAni.setAnimationCacheMode(sp.Skeleton.AnimationCacheMode.SHARED_CACHE)
        this.normalAni.getComponent(sp.Skeleton).premultipliedAlpha = false;
        if(spineData){
            this.normalAni.skeletonData = spineData;
        }
        
        this.showNormal(); 
    }

    resetShow () {
        this.showNormal(); 
    }

    showLightAni () {
        if(this._lineCount <= 0) { 
            this.showNormal(); 
            return; 
        } 
        this.aniNode.active = false; 
        // this.normalBG.stopAllActions(); 
        Tween.stopAllByTarget(this.normalBG)
        // this.normalAni.clearTracks(); 
        this.normalAni.setAnimation(0, "a2", false); 
    }

    showLightAniNoScale () {
        if(this._lineCount <= 0) { 
            this.showNormal(); 
            return; 
        } 
        this.aniNode.active = false; 
        Tween.stopAllByTarget(this.normalBG)
        // this.normalBG.stopAllActions(); 
    }

}