import { _decorator, Sprite, Node, SpriteAtlas, Animation, AnimationClip, Tween, v3, log, tween } from 'cc';
import { LBItem } from '../../Hall/script/Game/LB/LBItem';
import { AztecGameProtocol } from './AztecGameProtocol';
import SceneManager from '../../../Script/Model/SceneManager';
const { ccclass, menu, property } = _decorator;

@ccclass('AztecItem')
@menu('Game/Aztec/Item')
export class AztecItem extends LBItem {
    @property(Sprite)
    public countDownSprite: Sprite = null;
    @property(Node)
    public itemRectMask: Node = null;
    @property(Sprite)
    public iconBg: Sprite = null;
    @property(SpriteAtlas)
    public itemSpriteFrame: SpriteAtlas = null;
    @property(SpriteAtlas)
    public itemVagueSpriteFrame: SpriteAtlas = null;

    public itemBgAnimationClips: Array<AnimationClip> = [];

    onLoad() {
        this.itemBgAnimationClips = this.iconBg.getComponent(Animation).clips;
    }

    public _bBig = false;
    public bSunCoin = false;

    setValue(_val: any, spineDatas: any, isShowVague: any) {
        this._bBig = false;
        this.aniNode.active = false;
        this._value = _val;
        this._bSpecial = this.bSunCoin;
        this.iconBg.node.active = true;
        // this.iconBg.node.stopAllActions();
        Tween.stopAllByTarget(this.iconBg.node)

        this.normalBG.active = false;
        var frame = this.itemSpriteFrame.getSpriteFrame(AztecGameProtocol.SYMBOL_SPRITE_NAME[this._value]);
        if (isShowVague) {
            frame = this.itemVagueSpriteFrame.getSpriteFrame(AztecGameProtocol.SYMBOL_VAGUE_SPRITE_NAME[this._value]);
        }
        this.iconBg.spriteFrame = frame;
        let ss = isShowVague ? 1 : 0.5;
        this.iconBg.node.scale = v3(ss, ss, ss)
        if (this._value == AztecGameProtocol.WILD_ICON) {
            // this.iconBg.node.x = 4;
            this.iconBg.node.position = v3(4, this.iconBg.node.position.y)
        } else {
            // this.iconBg.node.x = 0;
            this.iconBg.node.position = v3(0, this.iconBg.node.position.y)
        }
    }

    getValue() {
        return this._value;
    }

    setGoldLabel(label: any) {
        log("setGoldLabel label = " + label);
        this.countDownSprite.node.active = label && parseInt(label) > 0;
        if (label && parseInt(label) > 0) {
            this.countDownSprite.spriteFrame = SceneManager.getInstance().currGameSceneScript.getGameComponent().getMainItemSprite().getSpriteFrame(AztecGameProtocol.COUNT_DOWN_SPRITE_NUM[label - 1]);
        }
    }

    getGoldLabel() {
        return this.countDownSprite;
    }

    setRowCount(_count: any) {
        this.node.active = true;
        return;
    }

    showAppearAction(isLarge: any) {
        if (this._value != AztecGameProtocol.FREE_ICON && this._value != AztecGameProtocol.BONUS_ICON) {
            return;
        }
    }

    public _totalCount = 0;
    resetShow() {
        if (this._totalCount > 1 || this._totalCount < 0) {
            return;
        }
        this.showNormal();
    }

    showNormal() {
        // this.node.stopAllActions(); 
        Tween.stopAllByTarget(this.node)
        this.iconBg.node.active = true;
        this.iconBg.getComponent(Animation).pause();
    }

    showGoldLight() {
        if (this._value != AztecGameProtocol.BONUS_ICON) {
            return;
        }
        this.showItemAni(AztecGameProtocol.ANIMATION_BONUS_ACTIVE);
    }

    showLightAni() {
        if (this._totalCount > 1) {
            return;
        }
        if (this._lineCount <= 0) {
            this.showNormal();
            return;
        }
    }

    showSpecialAni() {
        if (this._value != AztecGameProtocol.FREE_ICON) {
            return;
        }
        this.showItemAni(AztecGameProtocol.ANIMATION_FREE_ACTIVE);
    }

    showItemAni(aniIndex: any, changeItemType: any = -1) {
        log("[showItemAni] aniIndex", aniIndex)
        log("[showItemAni] ani name", this.itemBgAnimationClips[aniIndex].name)

        if (aniIndex == AztecGameProtocol.ANIMATION_MASK_ACTIVE || aniIndex == AztecGameProtocol.ANIMATION_COUNTDOWN_ACTIVE || aniIndex == AztecGameProtocol.ANIMATION_BONUS_ACTIVE
            || aniIndex == AztecGameProtocol.ANIMATION_WILD_ACTIVE || aniIndex == AztecGameProtocol.ANIMATION_FREE_ACTIVE) {
            this.iconBg.getComponent(Animation).play(this.itemBgAnimationClips[aniIndex].name);
            let ss = aniIndex == AztecGameProtocol.ANIMATION_WILD_ACTIVE ? 0.5 : 1;
            log("[showItemAni] ss", ss)
            this.iconBg.getComponent(Animation).on(Animation.EventType.PLAY, ()=>{
                this.iconBg.node.scale = v3(ss, ss, ss)
            })
            this.iconBg.getComponent(Animation).on(Animation.EventType.FINISHED, (() => {
                this.iconBg.node.scale = v3(.5, .5, .5);
                this.iconBg.spriteFrame = this.itemSpriteFrame.getSpriteFrame(AztecGameProtocol.SYMBOL_SPRITE_NAME[changeItemType ?? this._value]);
            }), this);
        } else if (aniIndex == AztecGameProtocol.ANIMATION_BONUS_NORMAL || aniIndex == AztecGameProtocol.ANIMATION_FREE_NORMAL) {
            this.iconBg.getComponent(Animation).play(this.itemBgAnimationClips[aniIndex].name);
            // this.node.stopAllActions();
            Tween.stopAllByTarget(this.node)
            tween(this.node)
                .to(0.15, { scale: v3(1.2, 1.2, 1.2) })
                .to(0.15, { scale: v3(1, 1, 1) })
                .start();
        } else {
            this.iconBg.getComponent(Animation).play(this.itemBgAnimationClips[aniIndex].name);
        }
    }

    getItemAni(aniIndex: any) {
        return this.itemBgAnimationClips[aniIndex]; 
    }

}