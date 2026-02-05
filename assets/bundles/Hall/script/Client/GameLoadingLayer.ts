import { _decorator, Component, Node, ProgressBar, ParticleSystem2D, Label,log, Sprite, tween, Vec3,screen, UITransform, macro } from 'cc';
const { ccclass, property } = _decorator;

import { ExternalFun } from "../../../../Script/External/ExternalFun";
import { GlobalUserItem } from "../../../../Script/Model/GlobalUserItem";

@ccclass('GameLoadingLayer')

export default class GameLoadingLayer extends Component {

    private static _node: Node;

    private static loadingLayer: GameLoadingLayer = null;
    private progressBar: ProgressBar;
   // private particle: ParticleSystem;

    circle: Node = null;
    bg: Node = null;
    progressLabel: Label = null;
    dot: Node[] = [];

    public static getInstance(): GameLoadingLayer {
        if (!this.loadingLayer)
            this.loadingLayer = new GameLoadingLayer();
        // game.addPersistRootNode(this.loadingLayer.node)
        return this.loadingLayer;
    }

    public get node1() {
        return GameLoadingLayer._node;
    }

    public set node1(node: Node) {
        GameLoadingLayer._node = node;
    }

    onStart(): void {
        log("gameloading start");
        this.node.on(Node.EventType.TOUCH_END, () => { }, this);
        this.node.getComponent(Sprite).spriteFrame = ExternalFun.getSingleSpriteFrame("Client/GameCommon/GameLoading/loading" + GlobalUserItem.nCurrentKindID);
        this.node.active = true;
        for (var i = 0; i < 4; i++) {
            this.dot[i].active = false;
        }
        this.dot[0].active = true;
        this.dotCnt = 1;

        tween(this.circle).stop()
        //this.circle.stopAllActions();
        tween(this.circle).repeatForever(tween().by(3 ,{angle:360}))
        //this.circle.runAction(repeatForever(rotateBy(3, 360)));

        this.node.getComponent(UITransform).width = screen.windowSize.width;
        this.node.getComponent(UITransform).height = screen.windowSize.height;
        this.node.setPosition(new Vec3(screen.windowSize.width / 2, screen.windowSize.height / 2));

        this.schedule(this.showDot, 0.5, macro.REPEAT_FOREVER);

    }

    private dotCnt: number = 1;
    showDot(dt: number): void {
        for (var i = 0; i < 4; i++) {
            this.dot[i].active = i < this.dotCnt;
        }
        this.dotCnt++;
        if (this.dotCnt > 4)
            this.dotCnt = 1;
    }

    onProgress(curr: number, total: number, loadingType: string = ""): void {
        var per: number = 0 != total ? Math.floor(curr / total * 100) : 0;
        if (per > 100) return;
        this.progressLabel.string = per + "%";
    }

    onComplete(): void {
        this.progressLabel.string = 100 + "%";
        this.scheduleOnce(() => {
            this.node.active = false;
            this.unschedule(this.showDot);
            log("gameloading complete");
        }, 0.5);
    }

    onInit(): void {
        this.progressLabel = GameLoadingLayer.getInstance().node1.getChildByName("content").getChildByName("progressLabel").getComponent(Label);
        this.progressLabel.string = 0 + "%";
        this.circle = GameLoadingLayer.getInstance().node1.getChildByName("content").getChildByName("loadingCircle");
        this.node.active = false;
        for (var i = 0; i < 4; i++) {
            this.dot[i] = GameLoadingLayer.getInstance().node1.getChildByName("content").getChildByName("dot" + i);
        }
    }
}
