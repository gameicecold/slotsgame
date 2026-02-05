import { _decorator, Component, log, Node, sp } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('HalloweenItem')
export class HalloweenItem extends Component {
    @property(sp.Skeleton)
    public normalAni: sp.Skeleton = null
    @property(Node)
    public aniNode: Node = null;
    @property([sp.SkeletonData])
    public itemSpines: Array<sp.SkeletonData> = [];

    start() {
        this.normalAni.setCompleteListener((event) => {
            let animName = event.animation.name;
            if (animName == "a2") {
                this.aniNode.active = false;
            }
        })
    }

    setValue(index: any) {
        this.normalAni.setAnimationCacheMode(sp.Skeleton.AnimationCacheMode.SHARED_CACHE)
        this.normalAni.getComponent(sp.Skeleton).premultipliedAlpha = false;

        // log("[HalloweenItem] index", index)
        if (this.itemSpines[index]) {
            this.normalAni.skeletonData = this.itemSpines[index];
        }
        this.showNormal();
    }

    resetShow() {
        // log("[resetShow]")
        this.showNormal();
    }

    showNormal() {
        // log("[HalloweenItem] showNormal", this.node.active, this.node.position)
        this.aniNode.active = false;
        // this.normalAni.clearTracks(); 
        this.normalAni.setAnimation(0, "a1", false);
    }

    showLightAni() {
        // log("[HalloweenItem] showLightAni")
        this.aniNode.active = true;
        // this.normalAni.clearTracks(); 
        this.normalAni.setAnimation(0, "a2", false);
        this.normalAni.addAnimation(0, "a1", true);
    }

    playEffect(effName: any, needStop = false) {
        log("[HalloweenItem] playEffect to do")
        // if (needStop) 
        // cc.vv.audioMgr.stopAllEffects(); 
        // cc.vv.audioMgr.playSFX(effName); 
    }

}