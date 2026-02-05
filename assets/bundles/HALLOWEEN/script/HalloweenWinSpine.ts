import { _decorator, Component, Label, log, sp, tween, Tween, v3 ,Node} from 'cc';
import { HalloweenAudioManager } from './HalloweenAudioManager';
import GameTool from '../../../Script/Game/GameTool';
import { HalloweenEventManager } from './manager/HalloweenEventManager';
import { HALLOWEEN_GAME_EVENT } from './HalloweenGameProtocol';
const { ccclass, property } = _decorator;

@ccclass('HalloweenWinSpine')
export class HalloweenWinSpine extends Component {
    @property(Label)
    public winScore: Label = null;
    @property(sp.Skeleton)
    public spine_light: sp.Skeleton = null
    @property(sp.Skeleton)
    public spine_coin: sp.Skeleton = null

    @property(Node)
    touchEventNode:Node = null;

    public cb = null;
    public sp = null;
    public auto = false
    public lock = false;


    start() {
        this.sp.setCompleteListener((event) => {
            let animName = event.animation.name;
            if (animName == "a1") {
                this.spine_light.setAnimation(0, "a2", true);
            } else if (animName == "a2") {
                this.spine_light.setAnimation(0, "a3", true);
                if (this.auto) {
                    this.moveCoinSpine();
                    this.sp.setAnimation(0, "a3", false);
                } else {
                    this.lock = false;
                    this.auto = false;
                }
            } else if (animName == "a3") {
                this.touchEventNode.active = false;
                this.node.active = false;
                this.cb && this.cb();
                this.cb = null;
                this.spine_light.node.active = false;
                this.spine_coin.node.active = false;
            }
        })

        this.touchEventNode.on(Node.EventType.TOUCH_END, this.clickClose, this)
    }

    public tweenID = null;

    showSpine(idx: any, idx2: any, sklData: any, cb: any, auto: any, llWinScore: any) {
        let audioManager = this.node.parent.parent.getComponent(HalloweenAudioManager);
        let audio1 = ["jacpot", "win_apocalypticwin", "win_massivewin", "win_hugewin", "win_bigwin", null][idx];
        let audio2 = ["_youwin", "_youwin", "_youwin", "_youwin", "_youwin", "_youwin"][idx];
        audioManager.playEffec(audio1);
        audioManager.playEffec(audio2);
        this.node.active = true;
        this.cb = cb;
        this.auto = auto;
        this.lock = true;
        this.sp = this.node.getComponent(sp.Skeleton);
        this.sp.skeletonData = sklData;
        this.sp.clearTracks();
        this.sp.setAnimation(0, "a1", false);
        this.sp.addAnimation(0, "a2", true);
        this.spine_light.node.active = true;
        this.spine_light.clearTracks();
        this.spine_light.setAnimation(0, "a1", true);
        if (this.tweenID) {
            this.tweenID.stop();
            this.tweenID = null;
        }
        // this.spine_coin.node.y = 0;
        this.spine_coin.node.position = v3(this.spine_coin.node.position.x, 0)
        this.spine_coin.node.active = true;
        this.spine_coin.clearTracks();
        this.spine_coin.setAnimation(0, "a" + idx2, true);
        this.winScore.string = GameTool.formatString2Score(llWinScore);
        HalloweenEventManager.instance.postMsg(HALLOWEEN_GAME_EVENT.EVENT_UPDATE_SCORE1)


    }

    clickClose() {
        log("[clickClose] this.lock", this.lock)
        log("[clickClose] this.auto", this.auto)
        if (this.lock || this.auto) { return; }
        this.lock = true;
        this.sp.setAnimation(0, "a3", false);
        this.moveCoinSpine();
    }

    moveCoinSpine() {
        this.tweenID = tween(this.spine_coin.node)
            .to(1, { position: v3(this.spine_coin.node.position.x, -400) })
            .start();
    }

}