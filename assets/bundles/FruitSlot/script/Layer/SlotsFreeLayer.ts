
/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
import { Component, Label, _decorator, sp, Node, tween } from "cc";
// import { ExternalFun } from "../../../../Script/External/ExternalFun";
import { EventConst, WindowConst } from "../Config/SlotsCMD_GAME";
import { GameDataManager } from "../DataManager/SlotsGameDataManager";
import { GameEventManager } from "../DataManager/SlotsGameEventManager";

const { ccclass, property } = _decorator;

// 获得免费次数层
@ccclass
export default class FreeLayer extends Component {

        @property(sp.Skeleton)
        lightAni: sp.Skeleton = null;

        @property(sp.Skeleton)
        freeAni: sp.Skeleton = null;

        @property(Label)
        freeCount: Label = null;

        protected onLoad(): void {
                this.lightAni.node.active = false;
                this.freeAni.node.active = false;
                this.freeCount.node.active = false;
        }

        start() {

        }

        // 显示动画
        setShow(nFreeCount: number) {
                // 播放音效
                GameDataManager.playEffect(WindowConst.SOUND_PRIZE_FREE);
                // 播放光的动画
                this.lightAni.node.active = true;
                this.lightAni.setAnimation(0, "3", true);
                // 播放免费动画
                this.freeAni.node.active = true;
                this.freeAni.setAnimation(0, "1", false);

                // 显示免费次数
                this.freeCount.node.active = true;
                this.freeCount.string = "" + nFreeCount;

                tween(this.node)
                        .delay(2)
                        .call(() => {
                                GameEventManager.instance.postMsg(EventConst.SET_FREE_END);
                                this.node.active = false
                        })
                        .start()
        }
}
