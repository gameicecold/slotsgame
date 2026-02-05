
/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
import { Component, Label, ParticleSystem, ProgressBar, Sprite, _decorator,Node, UITransform, log } from "cc";
import { GlobalUserItem } from "../Model/GlobalUserItem";
import { PublicDefine } from "../Model/PublicDefine";
import { GlobalLanText } from "../../Script/Lan/GlobalLanText";
const { ccclass, property } = _decorator;

@ccclass("LoadingLayer")
export default class LoadingLayer extends Component {

    private static _node: Node;

    private static loadingLayer: LoadingLayer = null;
    private progressLabel: Label;
    private version: Label;
    private progressBar: ProgressBar;
    private vmskpro:Node;
    private particle: ParticleSystem;
    private progressTag: Sprite;

    // public static getInstance(): LoadingLayer {
    //     return this.loadingLayer ? this.loadingLayer : new LoadingLayer();
    // }

    public static getInstance(): LoadingLayer {
        if (!this.loadingLayer)
            this.loadingLayer = new LoadingLayer();
        // game.addPersistRootNode(this.loadingLayer.node)
        return this.loadingLayer;
    }

    public get node1() {
        return this.node;
    }

    public set node1(node: Node) {
        this.node = node;
    }

    onStart(): void {
        log("[LoadingLayer] onStart")
        LoadingLayer.getInstance().node1.active = true;
        // var bg: Sprite = this.node.getChildByName("bg").getComponent(Sprite);
        // bg.node.width = winSize.width;
        // bg.node.height = winSize.height;
        // this.node.setPosition(new Vec2(winSize.width / 2, winSize.height / 2));
        // this.version.string = "version:" + PublicDefine.Version;
    }

    onProgress(curr: number, total: number, loadingType: string = ""): void {
        var per: number = 0 != total ? Math.floor(curr / total * 100) : 0;
        //if (per > 100) return;
        per = per <= 100 ? per : 100;
        this.progressLabel.string =  GlobalLanText.getStr("loadingLayer_string1")+ per;
        //设置进度条
        // this.progressBar.progress = per / 100;
        var wid = this.vmskpro.children[0].getComponent(UITransform).width;
        this.vmskpro.getComponent(UITransform).width = wid*per / 100;
        //设置粒子位置
        // if (this.currPercent > curr)
        //     return;
        var posx = -243 + per * 486 / 100;
        //this.particle.node.setPosition(v2(posx, 0));
        this.currPercent = curr;
    }

    onComplete(bHideLoading = true): void {
        this.progressLabel.string = GlobalLanText.getStr("loadingLayer_string1") + 100;
        // this.progressBar.progress = 1;
        if(this.vmskpro.children && this.vmskpro.children.length > 0){
            var wid = this.vmskpro.children[0].getComponent(UITransform).width;
            this.vmskpro.getComponent(UITransform).width = wid*1;
        }
       
        // var posx = -243 + 100 * 486 / 100;
        //this.particle.node.setPosition(v2(posx, 0));
        if (bHideLoading) {
            // this.scheduleOnce(() => {
                log("[LoadingLayer]onComplete1")
                this.node.active = false;
            // }, 0.1);
        } else {
            log("[LoadingLayer]onComplete2")
            this.node.active = true;
        }
    }
    private currPercent: number = 0;
    private lab_dec: Label = null;
    private _randNum: number = 0;
    onInit(): void {
        this.currPercent = 0;
        this.progressLabel = LoadingLayer.getInstance().node1.getChildByName("progressLabel").getComponent(Label);
        this.progressLabel.string = 0 + "%";
        log("[LoadingLayer]onInit")
        this.node.active = false;
        this.node.on(Node.EventType.TOUCH_END,this.onLoadingCallBack, this)

        //进度条
        // this.progressBar = LoadingLayer.getInstance().node.getChildByName("progressBar").getComponent(ProgressBar);
        // this.progressBar.progress = 0;
        this.vmskpro = this.node.getChildByName("promkf")

        //粒子
        // this.particle = this.progressBar.node.getChildByName("particlesystem").getComponent(ParticleSystem);
        this.version = LoadingLayer.getInstance().node1.getChildByName("version").getComponent(Label);
        this.version.string = GlobalLanText.getStr("loadingLayer_string2") + PublicDefine.Version;
        // this.progressTag = LoadingLayer.getInstance().node.getChildByName("progressTag").getComponent(Sprite);
        this.lab_dec = LoadingLayer.getInstance().node1.getChildByName("lab_dec").getComponent(Label);
        var length = GlobalUserItem.LaodingDecs.length;
        this._randNum = Math.floor(Math.random() * length);
        // this.lab_dec.string = GlobalLanText.getStr("loadingLayer_string1") + GlobalUserItem.LaodingDecs[this._randNum];
        this.lab_dec.string =  GlobalUserItem.LaodingDecs[this._randNum];
    }
    onLoadingCallBack(){
        log("[onLoadingCallBack]")
    }
}
