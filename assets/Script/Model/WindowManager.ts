
/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
import GameTool from "../Game/GameTool";
import { ExternalFun } from "../External/ExternalFun";
import { AudioPlay } from "../External/AudioPlay";
import { GameFrameEngine } from "./GameFrameEngine";
import { _decorator, log, screen,Node, Canvas, director, UITransform, Graphics, Color, v3 } from "cc";

// const { ccclass, property } = _decorator;

// @ccclass
export default class WindowManager {

    private static windowManager: WindowManager = null;
    private winList: Node[] = [];

    public static get instance(): WindowManager {
        return this.windowManager ? this.windowManager : this.windowManager = new WindowManager();
    }

    public openWindow(prefabResource: string, keepWin: string[] = [], blackMask: boolean = true, parentNode: Node = director.getScene(), isClose = false): Node {
        //删除不需要的窗口
        this.closeWindows(keepWin);
        var prefabName: string = prefabResource.split("/").pop();
        let wNode = this.getWinByName(prefabName);
        if ( wNode ) {
            log("窗口" + prefabName + "已经打开");
            if(isClose){
                this.closeWindow(wNode);
            }
            return;
        }
        
        var ht: number =screen.windowSize.height;
        var dht: number = screen.resolution.height;
        var winNode: Node = ExternalFun.getPrefabNode(prefabResource);
        winNode.name = prefabName;
        this.winList.push(winNode);
        parentNode.insertChild(winNode, 100);
        //winNode.getChildByName("content").scale = 0;
        var scale = (ht < dht) ? (ht / dht) : 1;
        //添加事件监听
        WindowManager.instance.addWindowEvents(winNode, blackMask);
        //winNode.getChildByName("content").runAction(scaleTo(0.15, scale, scale));
        return winNode;
    }


    public openBundleWindow(bundle, prefabResource: string, keepWin: string[] = [], blackMask: boolean = true, parentNode: Node = director.getScene()): Node {
        //删除不需要的窗口
        this.closeWindows(keepWin);
        var prefabName: string = prefabResource.split("/").pop();
        if (this.getWinByName(prefabName)) {
            log("窗口" + prefabName + "已经打开");
            return;
        }
        var ht: number = screen.windowSize.height;
        var dht: number = screen.resolution.height;
        var winNode: Node = ExternalFun.getBundlePrefabNode(bundle, prefabResource);
        winNode.name = prefabName;
        this.winList.push(winNode);
        parentNode.insertChild(winNode, 100);
        //winNode.getChildByName("content").scale = 0;
        var scale = (ht < dht) ? (ht / dht) : 1;
        //添加事件监听
        WindowManager.instance.addWindowEvents(winNode, blackMask);
        //winNode.getChildByName("content").runAction(scaleTo(0.15, scale, scale));
        return winNode;
    }

    private addWindowEvents(win: Node, blackMask: boolean): void {
        var btnClose: Node = win.getChildByName("content").getChildByName("btnClose");
        //WindowManager.instance.addClickEvent(win, "content", () => { }, win);
        var wd: number = screen.windowSize.width;
        var ht: number = screen.windowSize.height;
        //遮罩层事件监听
        var maskNode: Node = new Node();
        maskNode.name = "maskNode";
        maskNode.addComponent(UITransform).contentSize = screen.windowSize
        // maskNode.getComponent(UITransform).contentSize = screen.windowSize;
        var pen: Graphics = maskNode.addComponent(Graphics);
        // pen.fillColor = new Color(0, 0, 0, blackMask ? 100 : 0);
        pen.fillColor = new Color(0, 0, 0, blackMask ? 0 : 0);
        pen.fillRect(-wd / 2, -ht / 2, wd, ht);
        win.insertChild(maskNode, 0);
        maskNode.on(Node.EventType.TOUCH_END, () => { 
            log("[WindowManager][addWindowEvents] maskNode")
            this.closeWindow(win); 
        }, win);

        //如果有关闭按钮，添加事件监听
        if (btnClose) {
            btnClose.on(Node.EventType.TOUCH_END, () => { this.closeWindow(win); }, win);
        }
    }

    //关闭一个窗口
    public closeWindow(win: Node) {
        win.removeFromParent();
        GameTool.removeFromArr(win, this.winList);
        win = null;
        this.playCloseWindowEffect();
    }

    //关闭窗口音效
    private playCloseWindowEffect(): void {
        if (!GameFrameEngine.getInstance().getViewFrame())
            return;
        var closeWindowEffect: string = GameFrameEngine.getInstance().getViewFrame().closeWindowEffect;
        if (closeWindowEffect && "" != closeWindowEffect)
            AudioPlay.getInstance().playEffect(closeWindowEffect);
    }

    // 关闭所有不需要的窗口
    public closeWindows(keepWin: string[] = []): void {
        for (var i = 0, len = this.winList.length; i < len; i++) {
            //删除不在keep列表中的窗口
            if (keepWin.indexOf(this.winList[i].name) < 0) {
                this.closeWindow(this.winList[i]);
            }
        }
    }

    public getWinByName(winName: string): Node {
        for (var i = 0, len = this.winList.length; i < len; i++) {
            if (winName == this.winList[i].name)
                return this.winList[i];
        }
        return null;
    }

    public resizeAllWindows(): void {
        var wd: number = screen.windowSize.width;
        var ht: number = screen.windowSize.height;
        var dht: number = screen.resolution.height;
        var scale = v3((ht < dht) ? (ht / dht) : 1)
        for (var i = 0, len = this.winList.length; i < len; i++) {
            var win: Node = this.winList[i];
            win.setPosition(0, 0);
            win.getChildByName("content").setScale(scale);
            var maskNode: Node = win.getChildByName("maskNode");
            if (maskNode) {
                maskNode.getComponent(UITransform).contentSize = screen.windowSize;
                var pen: Graphics = maskNode.getComponent(Graphics);
                pen.clear();
                pen.fillRect(-wd / 2, -ht / 2, wd, ht);
            }
        }
    }

    /********************* 为node上的节点添加ccc自带系统事件监听 *************/
    public addSystemEvent(parentNode: Node, childName: string, type: string, callback: Function, target?: any, useCapture?: boolean) {
        var node: Node = parentNode.getChildByName(childName);
        node.on(type, callback, target, useCapture);
    }

    public addClickEvent(parentNode: Node, childName: string, callback: Function, target?: any, useCapture?: boolean) {
        this.addSystemEvent(parentNode, childName, Node.EventType.TOUCH_END, callback, target, useCapture)
    }
}
