import { _decorator, Component, instantiate, Label, Node, sp, tween, UIOpacity, v3 } from 'cc';
import { CRASHBase } from './CRASHBase';
import { CrashEventManager } from './manager/CrashEventManager';
import { CRASH_EVENT_CONFIG } from './CRASHProto';
const { ccclass, property } = _decorator;

@ccclass('CRASHAnimManager')
export class CRASHAnimManager extends Component {
    @property(Node)
    public coin = null;

    // @property([Node])
    // public awradAniNode = [];

    // @property([Node])
    // public awardAniArr = [];

    @property([Node])
    public awardAniArr1: Array<Node> = [];

    start() {
        this.initData();
    }

    public baseScript: CRASHBase = null;
    public layer_start: Node = null;
    public startNode = null;
    public sprite_startBG: Node = null
    public label_timeDown: Node = null
    public spine_rocket2: Node = null
    public spine_start: Node = null
    public spine_boom: Node = null
    public spine_rocket: Node = null

    initData() {
        this.baseScript = this.node.getComponent(CRASHBase);
        this.layer_start = this.node.getChildByPath("layer_start");
        this.startNode = this.node.getChildByPath("layer_start/startNode");
        this.sprite_startBG = this.node.getChildByPath("layer_start/sprite_startBG");
        this.label_timeDown = this.node.getChildByPath("layer_start/startNode/label_timeDown");
        this.spine_rocket2 = this.node.getChildByPath("layer_start/startNode/za_baod_hjfx");
        this.spine_start = this.node.getChildByPath("layer_map/spine_start");
        this.spine_boom = this.node.getChildByPath("layer_map/map/rocket/spine_boom");
        this.spine_rocket = this.node.getChildByPath("layer_map/map/rocket");
        this.spine_start.getComponent(sp.Skeleton).setCompleteListener(() => {
        })
        this.spine_boom.getComponent(sp.Skeleton).setCompleteListener((info) => {
            if (info.animation.name == "a1") {
                this.spine_boom.getComponent(sp.Skeleton).setAnimation(0, "a3", false);
            }
        })
    }

    startBetAnim(num: any) {
        this.layer_start.active = true;
        this.spine_rocket2.getComponent(sp.Skeleton).setAnimation(0, "b" + this.baseScript.randomRocket, true);
        let func = () => {
            if (num <= 0) {
                this.endBetAnim();
                this.unschedule(func);
                CrashEventManager.instance.postMsg(CRASH_EVENT_CONFIG.EVENT_BET_END_TIME)
                return;
            }
            num -= 1;
            this.label_timeDown.getComponent(Label).string = num;
        }
        func();
        this.schedule(func, 1);
    }

    endBetAnim() {
        this.layer_start.active = false;
    }

    rocketBoom(rocket: any) {
        this.spine_boom.active = true;
        // todo maybe error
        this.spine_boom.angle = -rocket.angle;
        if (this.spine_boom.activeInHierarchy) {
            this.spine_boom.getComponent(sp.Skeleton).setAnimation(0, "a1", false);
        }

        // this.spine_boom.getComponent(sp.Skeleton).setCompleteListener((event)=>{
        //     this.baseScript.resetCompData()
        // })
    }

    rocketStart() {
        this.spine_start.active = true;
        this.spine_start.getComponent(sp.Skeleton).setAnimation(0, "a2", false);
    }

    flyCoin() {
        for (let i = 0; i < 6; i++) {
            let coin = instantiate(this.coin);
            coin.active = true;
            coin.parent = this.node;
            let offsetX = Math.floor((Math.random() - 0.5) * 100);
            let offsetY = Math.floor((Math.random() - 0.5) * 40);
            coin.setPosition(v3(-475.693 + offsetX, 128.079 + offsetY));
            tween(coin)
                .by(0.2, { position: v3(0, 75, 0) }, { easing: 'sineOut' })
                .by(0.2, { position: v3(0, -75, 0) }, { easing: 'sineOut' })
                .to(0.5, { position: v3(346, 310, 0) })
                .call(() => {
                    setTimeout(() => {
                        if (this.node && this.node.name != "") { coin.destroy(); }
                    }, 10);
                })
                .start()
        }
    }

    showAwardAni(tx = "", tScore = "", index = 0) {
        // tx 多少倍  tScore 多少分
        let retStr = `x${tx}  RECOGER(${tScore})`
        let aNode = this.awardAniArr1[index];
        aNode.getChildByName("text").getComponent(Label).string = retStr
        aNode.active = true;
        aNode.position = v3(aNode.position.x, 314)
        aNode.getComponent(UIOpacity).opacity = 0
        let aniFTime = .3

        tween(aNode)
            .to(aniFTime, { position: v3(aNode.position.x, 214) })
            .delay(1.2)
            .call(() => {
                // 消失
                tween(aNode)
                    .to(aniFTime, { position: v3(aNode.position.x, 314) })
                    .call(() => {
                        aNode.active = false;
                    })
                    .start()
            })
            .start()

        tween(aNode.getComponent(UIOpacity))
            .to(aniFTime, { opacity: 255 })
            .start()

    }

}

