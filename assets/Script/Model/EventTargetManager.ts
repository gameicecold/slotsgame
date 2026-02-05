import { Component, _decorator, EventTarget, Event } from "cc";

const {ccclass, property} = _decorator;

@ccclass("EventTargetManager")
export class EventTargetManager extends Component {

    private static instance: EventTargetManager = null;
    private eventtarget:EventTarget = null;
    public static getInstance(): EventTargetManager {
        if (null == this.instance) {
           this.instance = new EventTargetManager();
        }
        this.instance.onInitData()
        return this.instance;
     }

     onInitData(){
        if(!this.eventtarget){
            this.eventtarget = new EventTarget();
        }
     }
     
    public get ETargetManager():EventTarget{
         return this.eventtarget;
     }

    // update (dt) {}
}

export class MyEvent extends Event {
    constructor(name: string, bubbles?: boolean, detail?: any) {
        super(name, bubbles);
        this.detail = detail;
    }
    public detail: any = null;  // 自定义的属性
}
