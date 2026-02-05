/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
// /**
//  * 封装websocket
//  */
// 
// import { Socket } from "net";
// import { ExternalFun } from "./External/ExternalFun";
import { log, sys } from "cc";
import { HeartManager } from "./External/HeartManager";
import { GlobalUserItem } from "./Model/GlobalUserItem";
import SceneManager from "./Model/SceneManager";
import { PublicDefine } from "./Model/PublicDefine";
import { BaseFrame } from "./BaseFrame";

/**
 * 套接字处理
 */
export class TcpSocket {
    /**
     *套接字状态
        */
    private m_eSocketStatus: number = WebSocket.CLOSED;

    /**
     * 服务实例
     */
    private m_SocketServiceModule: BaseFrame = null;

    private m_webSocket;

    /**
    * 将套接字连接到指定的主机和端口
    * @param host 要连接到的主机的名称或 IP 地址
    * @param port 要连接到的端口号
    */
    connect(host: string, port: number) {
        if (this.m_eSocketStatus == WebSocket.OPEN || this.m_eSocketStatus == WebSocket.CONNECTING) {
            log("socket is connecting or socket has connect,please close then connect");
            return;
        }

        //设置状态
        this.setConnectStatus(WebSocket.CONNECTING);

        if (this.m_eSocketStatus !== 1) {
            //当前接口没有打开
            //重新连接

            var strhead = "ws://";
            // web 正式服 才用wss
            if (sys.isBrowser && !PublicDefine.MAIN_URL_IS_TEST) {
                strhead = "wss://";
                log("用了wss了");
            }
            // host = "test.lucktp.com";
            // GlobalUserItem.H5ServerAddr = "d2p5m120t5lkd0.cloudfront.net"
            try {
                log("[tcpconnect]GlobalUserItem.H5ServerAddr", GlobalUserItem.H5ServerAddr)
                if (sys.platform == sys.Platform.ANDROID) {
                    GlobalUserItem.H5ServerAddr = "";
                }

                if (GlobalUserItem.H5ServerAddr) {
                    log("[H5ServerAddr]", strhead + GlobalUserItem.H5ServerAddr)
                    this.m_webSocket = new WebSocket(strhead + GlobalUserItem.H5ServerAddr);
                } else {
                    this.m_webSocket = new WebSocket(strhead + host + ":" + port);
                }
                // log("[TcpConnect] connect", this.m_webSocket)
                this.m_webSocket.onopen = this._onOpen.bind(this);
                this.m_webSocket.onclose = this._onClose.bind(this);
                this.m_webSocket.onmessage = this._onMessage.bind(this);
                this.m_webSocket.onerror = this._onError.bind(this);
                this.m_webSocket.binaryType = "arraybuffer";
                var randid = Math.random() * 100000000;
                this.m_webSocket._opensocketId = randid;
                this._opensocketId = randid;
                GlobalUserItem._opensocketId = randid;
                log("connectsdfsdid :", randid);
                GlobalUserItem.LoadData();
                log("connect-----", host, port);
                this.createLinkTimer();

                GlobalUserItem.bConnectInGame = true;
                // this.m_webSocket.HeartLogic = new HeartManager();
                // this.m_webSocket.HeartLogic.startPingLogic();
            } catch (error) {
                log("[TcpSocket] connect", error)
            }

        }
        return this;
    }
    private _timer = null;
    createLinkTimer() {
        this.clearLinkTimer();
        this._timer = setTimeout(() => {
            this.m_webSocket.close();
        }, 50000);
    }
    clearLinkTimer() {
        if (this._timer) {
            clearTimeout(this._timer);
            this._timer = null;
        }
    }

    /**
     * 关闭连接
     */
    close() {
        //socket关闭
        log("[Socket Close msg]")
        this.m_webSocket.close();

       
    }

    /**
    * TCP服务实例
    */
    public setServiceModule(serviceModule: BaseFrame): void {
        if (this.m_SocketServiceModule)
            this.m_SocketServiceModule = null;

        this.m_SocketServiceModule = serviceModule;
    }

    private _opensocketId = null;
    /**
     * 连接监听
     */
    _onOpen(e: Event) {
        this.setConnectStatus(WebSocket.OPEN);
        if (this.m_SocketServiceModule) {
            this.m_SocketServiceModule.socketConnectSuccess();
        }
        log("--------_onOpen-----");
        this.clearLinkTimer();
    }

    /**                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        
     * 数据监听
     */
    _onMessage(e: MessageEvent) {
        //加入缓冲队列
        if (this.m_SocketServiceModule) {
            log("[_onMessage] data", e.data)
            // log("_onMessage", e.lastEventId, e.origin, e.data);
            this.m_SocketServiceModule.socketMessage(e.data, e.target);
        }
        // log("--------_onMessage-----");
    }

    /**
     * 关闭监听
     */
    //this的内容_onClose
    //0  binaryType: "arraybuffer"
    //  bufferedAmount: 0
    //  extensions: ""
    //  onclose: ƒ (e)
    //  onerror: ƒ ()
    //  onmessage: ƒ ()
    //  onopen: ƒ ()
    //  protocol: ""
    //  readyState: 3
    //  url: "ws://118.31.61.3:6007/"
    //  _opensocketId: 23321552.05154809
    _onClose(e: CloseEvent) {
        //服务关闭
        // if (this.m_SocketServiceModule && this.m_SocketServiceModule.getServiceModule()) {
        //     this.m_SocketServiceModule.getServiceModule().closeService();
        // }
        var socket = e.target;
        // socket["HeartLogic"].clearPPTimer();
        console.log("socket close---> code", e.code);
        console.log("socket close---> reason", e.reason);
        log("_opensocketId--->", this._opensocketId);

        log("[_onClose] this.m_eSocketStatus--->", this.m_eSocketStatus);
        if(this.m_SocketServiceModule && this.m_SocketServiceModule.onSocketClose){
            this.m_SocketServiceModule.onSocketClose()
        }
        if (socket) {
            log("socketid--->", socket["_opensocketId"]);
        }
        if (socket["_opensocketId"] == this._opensocketId) {
            this.setConnectStatus(WebSocket.CLOSED);
            // HeartManager.getInstance().clearPPTimer();

            //设置socket状态
            //判断状态 maybe to do
            if (this.m_SocketServiceModule) {
                if (this.m_eSocketStatus != WebSocket.CLOSING) //CLOSING为用户主动断开
                {
                    //需断线重连
                    // this.m_SocketServiceModule.onReconnect(2000);
                }
            }
        }
        this.clearLinkTimer();
         //释放服务模块
         this.setServiceModule(null);
    }
    /**
     * 异常监听
     */
    _onError(e: Event) {
        //失败通知 已经连不上了
        console.log("socket error", JSON.stringify(e));
        // cannot connect again
        // this.setConnectStatus(WebSocket.CLOSING);
        // this.m_needReconnect = false
        SceneManager.isGameLoading = false
        SceneManager.getInstance().hideWaitLayer()
        if (this.m_SocketServiceModule && this.m_SocketServiceModule.onSocketError)
            this.m_SocketServiceModule.onSocketError(e);

        // log("[_onError] this.m_webSocket", this.m_webSocket)
        this.m_webSocket.close();
        this.setServiceModule(null);
        this.clearLinkTimer();

    }

    /**
     * 连接状态
     */
    public setConnectStatus(status): void {
        this.m_eSocketStatus = status;
    }

    /**
     * 连接状态
     */
    public isConnected(): boolean {
        return this.m_eSocketStatus == WebSocket.OPEN;
    }

    //头部 + 数据区域 合并起来 然后加密
    //最后一并 send

    public send(pdata: ArrayBuffer) {
        this.m_webSocket.send(pdata);
    }



}
