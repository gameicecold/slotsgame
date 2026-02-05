import { Component, Sprite, _decorator,Node, UITransform, instantiate, v3, Label, tween, log } from "cc";
import { ExternalFun } from "../../../../Script/External/ExternalFun";
import GameTool from "../../../../Script/Game/GameTool";
import { CMD_PMDResult } from "../../../../Script/Head/CMD_Property";
import { GlobalUserItem } from "../../../../Script/Model/GlobalUserItem";
const {ccclass, property} = _decorator;

// 1 左向右 2 右向左
const PMD_DIRECT = 1;

@ccclass("PmdRot")
export class PmdRot extends Component {

    @property(Node)
	noticeContent: Node = null;
    @property(Node)
	noticeBg: Node = null;
    // @property(Node)
	// mvnode: Node = null;

    @property(Sprite)
	mwhed: Sprite = null;

    @property(Node)
    maskNode:Node = null;

    @property(Node)
    node_pre:Node = null;

    // @property(Label)
	// lfkd1: Label = null;
    // @property(Label)
	// lfkd2: Label = null;
    
    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}
    private tabNotice:Array<any> = [];
    private noticeIndex = 0;
    
    protected start(): void {
        this.node_pre.active = false;
    }
    onEnable(){
        
        if(!GlobalUserItem.bGGcheck){
            // ExternalFun.getEventCenter().on("MSG_PMD_RESULT", this.onGetPlazaNotice, this);
            ExternalFun.getEventCenter().on("MSG_PMD_RESULTNEW", this.onGetPlazaNoticeNew, this);
        }
    }

    protected onDisable(): void {
        log("[pmdRot] onDisable", this.noticeContent.children.length)
        ExternalFun.getEventCenter().targetOff(this);   
    }
    protected onDestroy(): void {
        // this.noticeContent.removeAllChildren();
    }

    onGetPlazaNoticeNew(data){
        // 暂时关闭
        // return
        log("[onGetPlazaNoticeNew] data.len", data.length)
        if(data.length > 0){
            for (let index = 0; index < data.length; index++) {
                this.tabNotice.push(data[index])
            }

            this.onShowPlazaNotice()
        }
    }

    onShowTurnTablePMD(data){
        // only 2
        if(data.length > 0){
            let retData = []
            for (let index = 0; index < 50; index++) {
                retData.push(data[0])
                retData.push[data[1]]
            }
            this.tabNotice = retData;

            this.onShowPlazaNotice()
        }
    }

    onGetPlazaNotice(pData:CMD_PMDResult){
        // log("onGetPlazaNotice",pData);
        // var content:string = pData.szString;
        if (!pData || !pData.szString) {
			return;
		}
        this.tabNotice.push(pData.szString);
		//展示跑马灯
		if (1 == this.tabNotice.length) //只有一条，意味着是刚插入
		{
			this.onShowPlazaNotice();
		}
    }

    setNoticeBg(isShow){
        this.noticeBg.active = isShow;

    }
    //    6/&Player132051/&2079.00/&TPWar 20
    getchangeContent(rct:string){
        // log("hfakd:",rct)
        // var arr = rct.split('/&');
        // log("hfakd2:",arr)
        // // var str = `Congratulations！<size=30><color=#78FF78> ${arr[1]}</c></size> win <size=30><color=#FFED74>${arr[2]}</c></size>,in room <size=30><color=#57FFF1>${arr[3]}</c></size>`;
        // var str = `<size=30><color=#78FF78> ${arr[1]}</c></size> win <size=30><color=#FFED74>${arr[2]}</c></size>,in room <size=30><color=#57FFF1>${arr[3]}</c></size>`;

        // let bundle = assetManager.getBundle('Hall');
        // this.mwhed.spriteFrame =  ExternalFun.getSingleSpriteFrame("gdHall/vhead/rtildx_" + arr[0], bundle);
        // return str;
    }

    private m_limtOnlyOnce = false
    onShowPlazaNotice(){
        if(this.m_limtOnlyOnce){
            log("[onShowPlazaNotice]wait this.m_limtOnlyOnce")
            return
        }
        this.m_limtOnlyOnce = true;
        var content = this.noticeContent;
		content.removeAllChildren();

		if (0 == this.tabNotice.length) {
			return;
        }
        // let bundle = assetManager.getBundle('Hall');
        this.setNoticeBg(true);
        //创建跑马灯文字
        
        // var width = this.noticeBg.width;
        var width = this.maskNode.getComponent(UITransform).width
		// var node = new Node("Label");
		// // content.addChild(node);
		// node.anchorX = 0;
        // node.anchorY = 0.5;
		// node.setPosition(v2(width/2, 0));

		// var label = node.addComponent(RichText);
		// label.fontSize = 24;
		// label.lineHeight = 28

		//获取当前播放index
		if (this.noticeIndex >= this.tabNotice.length) {
			this.noticeIndex = 0
		}
        var info = this.tabNotice[this.noticeIndex];

        // var arr = info.split('/&');//    6/&Player132051/&2079.00/&TPWar 20
        // var contstr:string = this.getchangeContent(info);
        
        // label.string = contstr;
        var contstr = info;
		

        // var pre = instantiate(this.mwhed.node.parent.parent.parent);
        var pre = instantiate(this.node_pre)
        pre.active = true;
        // 没有头像
        // var icon = pre.children[1].children[0].children[0].getComponent(Sprite);
        // icon.spriteFrame =  ExternalFun.getSingleSpriteFrame("gdHall/vhead/mdhv_" + arr[0], bundle);
        // pre.addChild(node);
        pre.getComponent(UITransform).anchorX = 0;
        pre.getComponent(UITransform).anchorY = 0.5;
        
		pre.setPosition(v3(width/2, 0));
        content.addChild(pre);

        var label = pre.children[2].getComponent(Label);
        label.fontSize = 30;
		label.lineHeight = 30
        
        label.string = contstr;
        
        var singleLen = ExternalFun.getLaberLenth(info, label.fontSize);
		// var time = length / 172 + 2;
        var self = this;
        
        // let speedAm = 350;
        // let time = (singleLen+width)/speedAm
        // this.mwhed.spriteFrame =  ExternalFun.getSingleSpriteFrame("gdHall/vhead/mdhv_" + arr[0], bundle);
		// pre.runAction(sequence(moveTo(time, v2(endx, 0)), delayTime(0), callFunc(function () {
        //     self.setNoticeBg(false);
        //     self.tabNotice.splice(self.noticeIndex, 1);
		// 	self.onShowPlazaNotice();
		// })));
        // log("[singleLen]", singleLen)
        // log("[label length1]", pre.children[2].getContentSize().width)
        // log("[text]", info)
        // real 1428.46
        //count 1941
        // next frame get lable width
        
        // 左向右
        let realEndPox = 0;

        tween(pre)
        .delay(.01)
        .call(()=>{
            // log("[label length2]", pre.children[2].getContentSize().width)
            let speedAm1 = 100;
            let singleLen1 = pre.children[2].getComponent(UITransform).width;
            // 从右向左
            let startPosX = width/2;
            let endPosX = .5*width*-1-singleLen1;
            
            realEndPox = endPosX;
            if(PMD_DIRECT == 1){
                pre.getComponent(UITransform).anchorX = 0;
                pre.getComponent(UITransform).anchorY = 0.5;
                realEndPox = startPosX;
                pre.setPosition(v3(endPosX,0,0))
            }else{
                realEndPox = endPosX;
                pre.setPosition(v3(startPosX,0,0))
                pre.getComponent(UITransform).anchorX = 0;
                pre.getComponent(UITransform).anchorY = 0.5;
            }

            let time1 = (singleLen1 + width)/speedAm1;

            tween(pre)
            .to(time1, {position:v3(realEndPox, 0, 0)})
            .call(()=>{
                // log("[label length3]", pre.children[2].getContentSize().width)
                if(self && self.node){
                    self.setNoticeBg(false);
                    self.tabNotice.splice(self.noticeIndex, 1);
                    self.m_limtOnlyOnce = false;
                    self.onShowPlazaNotice();
                }
            })
            .start()
        })
        .start()

        // tween(pre)
        // .to(time, {position:v3(singleLen*-1, 0, 0)})
        // .call(()=>{
        //     // log("[label length3]", pre.children[2].getContentSize().width)
        //     self.setNoticeBg(false);
        //     self.tabNotice.splice(self.noticeIndex, 1);
		// 	self.onShowPlazaNotice();
        // })
        // .start()

        return;
        // var content = this.noticeContent;
		// content.removeAllChildren();
		// if (0 == this.tabNotice.length) {
		// 	return;
        // }
        // this.setNoticeBg(true);
        // if (this.noticeIndex >= this.tabNotice.length) {
		// 	this.noticeIndex = 0
		// }
        // //获取当前播放index
        // var info = this.tabNotice[this.noticeIndex];
        // // var contstr:string = this.getchangeContent(info);
        // var arr = info.split('/&');//    6/&Player132051/&2079.00/&TPWar 20
        // // var str = `Congratulations！<size=30><color=#78FF78> ${arr[0]}</c></size> win <size=30><color=#FFED74>${arr[1]}</c></size>，in room <size=30><color=#57FFF1>${arr[2]}</c></size>`;
        // GameTool.setNameLimit(arr[1], this.lfkd1, 15);
        // // var sdf = `${arr[1]} win`;
        // // this.lfkd1.string = sdf;
        // this.lfkd1.string = this.lfkd1.string + " win";
        // this.lfkd2.string = ""+arr[2];
        // let bundle = assetManager.getBundle('Hall');
        // this.mwhed.spriteFrame =  ExternalFun.getSingleSpriteFrame("gdHall/vhead/mdhv_" + arr[0], bundle);

        // var pstartnode = this.node.getChildByName("rightstart");
        // var pednode = this.node.getChildByName("righte");
        // this.mvnode.setPosition(pstartnode.getPosition());
        // var epos = pednode.getPosition();
        // var seq = sequence(moveTo(0.3,epos),delayTime(5),callFunc(()=>{
        //     this.setNoticeBg(false);
        //     this.tabNotice.splice(this.noticeIndex, 1);
        // },this,null));
        // this.mvnode.runAction(seq);
    }

    // update (dt) {}
}
