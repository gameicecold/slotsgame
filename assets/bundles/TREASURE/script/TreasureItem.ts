import { _decorator, log, sp, Tween, v3 } from 'cc';

import { LBItem } from '../../Hall/script/Game/LB/LBItem';
// import { Global } from '..\..\..\Lobby\scripts\Base\Helper\Global';
import { TreasureGameProtocol } from './TreasureGameProtocol';
const { ccclass, menu } = _decorator;

@ccclass('TreasureItem')
@menu('Game/Treasure/Item')
export class TreasureItem extends LBItem {

    setValue (_val: any, spineData: any, _bSpe: any) {
        switch (_val) { 
            case 0: 
            case 1: 
            case 2: 
            case 3: 
            case 4: 
            case 5: 
            case 15: 
            case 16: 
            case 17: 
                this.node.scale = v3(1.3,1.3,1.3); 
                break; 
            default: 
                this.node.scale =  v3(1,1,1); 
                break; 
        } 
        this._value = _val; 
        this._bSpecial = _bSpe; 
        this.normalAni.skeletonData = spineData; 
        this.normalAni.setAnimationCacheMode(sp.Skeleton.AnimationCacheMode.SHARED_CACHE)
        this.normalAni.getComponent(sp.Skeleton).premultipliedAlpha = false;
        this.showNormal(); 
    }

    resetShow () {
        if(this._bSpecial || this._value >= TreasureGameProtocol.NORMAL_ITEM_COUNT-1) { 
            return; 
        } 
        this.showNormal(); 
    }

    showLightAni () {
        if(this._lineCount <= 0) { 
            this.showNormal(); 
            return; 
        } 
        this.aniNode.active = false; 
      //  this.normalBG.stopAllActions(); 
       Tween.stopAllByTarget(this.normalBG)
       // this.normalAni.clearTracks(); 
        this.normalAni.setAnimation(0, "a2", false); 
        this.normalAni.addAnimation(0, "a1", true); 
    }

    showSpecial3Ani () {
        this.aniNode.active = false; 
        //this.normalBG.stopAllActions(); 
        Tween.stopAllByTarget(this.normalBG)
       // this.normalAni.clearTracks(); 
        this.normalAni.setAnimation(0, "a3", false); 
        this.normalAni.addAnimation(0, "a1", true); 
    }

    showSpecialOper () {
        this.aniNode.active = false; 
        //this.normalBG.stopAllActions(); 
        Tween.stopAllByTarget(this.normalBG)
       // this.normalAni.clearTracks(); 
        this.normalAni.setAnimation(0, "a2", false); 
        this.normalAni.addAnimation(0, "a1", true); 
    }

    showBefore (bSpecial: any, bJackpot: any, bBonus: any) {
        if(this._bSpecial || this._value >= TreasureGameProtocol.NORMAL_ITEM_COUNT-1) { 
            if(this._bSpecial) { 
                this.playEffect("diamon") 
            } 
            if(this._value == TreasureGameProtocol.NORMAL_ITEM_COUNT-1) { 
                this.playEffect("VELOZESPAGAR") 
            } 
            this.showSpecial3Ani(); 
            return; 
        } 
        if(this._bSpecial) { 
            if(!bSpecial) { 
                this.showSpecial3Ani(); 
            } 
            return; 
        } 
        if(this._value == TreasureGameProtocol.NORMAL_ITEM_COUNT-1) { 
            if(!bJackpot) { 
                this.showSpecial3Ani(); 
            } 
            return; 
        } 
        if(this._value >= TreasureGameProtocol.NORMAL_ITEM_COUNT) { 
            if(!bBonus) { 
                this.showSpecial3Ani(); 
            } 
            return; 
        } 
    }

    showLightAniNoScale (bSpecial: any = false, bJackpot: any = false, bBonus: any = false) {
        if(this._bSpecial) { 
            if(bSpecial) { 
                this.showSpecialOper(); 
            }else{ 
            } 
            return; 
        } 
        if(this._value == TreasureGameProtocol.NORMAL_ITEM_COUNT-1) { 
            if(bJackpot) { 
                this.scheduleOnce(()=>{ 
                    this.showSpecialOper(); 
                },1) 
            }else{ 
            } 
            return; 
        } 
        if(this._value >= TreasureGameProtocol.NORMAL_ITEM_COUNT) { 
            if(bBonus) { 
                this.showSpecialOper(); 
            }else{ 
            } 
            return; 
        } 
        if(this._lineCount <= 0) { 
            this.showNormal(); 
            return; 
        } 
        this.aniNode.active = false; 
        //this.normalBG.stopAllActions();
        Tween.stopAllByTarget(this.normalBG)
         
    }

    playEffect (effName: any, needStop = false) {
        log("TreaureItem playEffect")
        // if(needStop) 
            // cc.vv.audioMgr.stopAllEffects(); 
        // cc.vv.audioMgr.playSFX(effName);  
    }

}
