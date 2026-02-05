import { _decorator, Component, Node } from 'cc';
import { MyEvent } from '../../../../../../Script/Model/EventTargetManager';

export class LBGameEventManager extends Node {
    constructor() {
        super();
    }
    private static gameEventManager: LBGameEventManager = null;
    public static get instance(): LBGameEventManager {
        return LBGameEventManager.gameEventManager ? LBGameEventManager.gameEventManager : LBGameEventManager.gameEventManager = new LBGameEventManager();
    }
    public registerMsg(msgName: string, callBack: Function, target: any, useCapture: boolean = true): void {
        this.on(msgName, callBack, target, useCapture);
    }
    public unregisterMsg(msgName: string, callBack: Function, target: any, useCapture: boolean = true): void {
        this.off(msgName, callBack, target, useCapture);
    }
    public postMsg(msgName: string, data: any = [], useCapture: boolean = true): void {
        // var e: Event.EventCustom = new Event.EventCustom(msgName, useCapture);
        // e.detail = data;
        
        let e:MyEvent = new MyEvent(msgName, useCapture, data)
        this.dispatchEvent(e);
    }

    public static releaseSelf(): void {
        LBGameEventManager.gameEventManager = null;
    }
}


