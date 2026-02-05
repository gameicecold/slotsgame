import { _decorator, Component, Node } from 'cc';
import { MyEvent } from '../../../../Script/Model/EventTargetManager';

export class OlympusEventManager extends Node {
    constructor() {
        super();
    }
    private static gameEventManager: OlympusEventManager = null;
    public static get instance(): OlympusEventManager {
        return OlympusEventManager.gameEventManager ? OlympusEventManager.gameEventManager : OlympusEventManager.gameEventManager = new OlympusEventManager();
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
        OlympusEventManager.gameEventManager = null;
    }
}


