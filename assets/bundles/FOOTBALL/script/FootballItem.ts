import { _decorator, Tween, v3 } from 'cc';
import { LBItem } from '../../Hall/script/Game/LB/LBItem';
const { ccclass, menu } = _decorator;

@ccclass('FootballItem')
@menu('Game/Football/Item')
export class FootballItem extends LBItem {

    setValue(_val: any, spineData: any = null, _bSpe: any) {
        this.node.scale = v3(0.9, 0.9, 0.9);
        if (_val == 0) {
            this.node.scale = v3(0.8, 0.8, 0.8);
        }
        this._value = _val;
        this._bSpecial = _bSpe;
        if (spineData)
            this.normalAni.skeletonData = spineData;
        this.showNormal();
    }

    resetShow() {
        this.showNormal();
    }

    showLightAni() {
        if (this._lineCount <= 0) {
            this.showNormal();
            return;
        }
        this.aniNode.active = false;
        // this.normalBG.stopAllActions();
        Tween.stopAllByTarget(this.normalBG)
        this.normalAni.clearTracks();
        this.normalAni.setAnimation(0, "a2", false);
    }

    showLightAniNoScale() {
        if (this._lineCount <= 0) {
            this.showNormal();
            return;
        }
        this.aniNode.active = false;
        // this.normalBG.stopAllActions();
        Tween.stopAllByTarget(this.normalBG)
    }

    showGoldShoesAni() {
        this.aniNode.active = false; 
        // this.normalBG.stopAllActions(); 
        Tween.stopAllByTarget(this.normalBG)
        this.normalAni.clearTracks(); 
        this.normalAni.setAnimation(0, "a4", false); 
        this.normalAni.addAnimation(0, "a3", false); 
    }

}
