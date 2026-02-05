import { _decorator, Component, Node } from 'cc';
import { MyEvent } from '../../../../Script/Model/EventTargetManager';

import { LBGameEventManager } from "../../../Hall/script/Game/LB/manager/LBGameEventManager";

export class GoldTigerEventManager extends LBGameEventManager {
    
}

//export class GoldTigerEventManager extends Node {
    // constructor() {
    //     super();
    // }
    // private static gameEventManager: GoldTigerEventManager = null;
    // public static get instance(): GoldTigerEventManager {
    //     return GoldTigerEventManager.gameEventManager ? GoldTigerEventManager.gameEventManager : GoldTigerEventManager.gameEventManager = new GoldTigerEventManager();
    // }
    // public registerMsg(msgName: string, callBack: Function, target: any, useCapture: boolean = true): void {
    //     this.on(msgName, callBack, target, useCapture);
    // }
    // public unregisterMsg(msgName: string, callBack: Function, target: any, useCapture: boolean = true): void {
    //     this.off(msgName, callBack, target, useCapture);
    // }
    // public postMsg(msgName: string, data: any = [], useCapture: boolean = true): void {
    //     // var e: Event.EventCustom = new Event.EventCustom(msgName, useCapture);
    //     // e.detail = data;
        
    //     let e:MyEvent = new MyEvent(msgName, useCapture, data)
    //     this.dispatchEvent(e);
    // }

    // public static releaseSelf(): void {
    //     GoldTigerEventManager.gameEventManager = null;
    // }
//}


