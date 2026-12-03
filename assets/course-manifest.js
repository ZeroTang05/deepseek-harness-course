/**
 * DeepSeek Harness 深度交互式架构教材 — 全书目录与元数据清单
 *
 * 本文件同时支持浏览器端 (<script> 挂载至 globalThis.DSH_COURSE) 与 Node.js 构建脚本加载，
 * 保证本地 file:// 直接双击打开与线上静态托管部署均零跨域运行。
 */
(function (root) {
  'use strict';

  /**
   * 6 大分卷主题配色与定位说明
   */
  const VOLUMES = [
    {
      id: 'vol-1',
      number: '第一卷',
      title: '概念基石与全景数据流',
      subtitle: '零代码负担起步：用日常直觉与端到端数据流看懂智能体运行底座（Harness）的全貌',
      accent: '#D94F30',
      accentHover: '#C4432A',
      accentLight: '#FDEEE9',
      accentMuted: '#E8836C',
      badge: '概念与数据流篇 · 第 001–018 讲'
    },
    {
      id: 'vol-2',
      number: '第二卷',
      title: '心脏解剖：Core 核心包与 LLM 流式引擎源码',
      subtitle: '走进微内核、只追加会话账本、提示词组装器、工具管线与主循环的真实 TypeScript 实现',
      accent: '#2A7B9B',
      accentHover: '#1F6280',
      accentLight: '#E4F2F7',
      accentMuted: '#5A9DB8',
      badge: '内核源码篇 · 第 019–038 讲'
    },
    {
      id: 'vol-3',
      number: '第三卷',
      title: '双手与感官：工具生态、沙盒隔离与执行世界源码',
      subtitle: '拆解进程管理、Bash、持久终端、沙盒限制、SSH 远程迁移、文件系统、LSP 与 MCP 实现',
      accent: '#2D8B55',
      accentHover: '#226B41',
      accentLight: '#E8F5EE',
      accentMuted: '#5AAD7A',
      badge: '执行能力篇 · 第 039–058 讲'
    },
    {
      id: 'vol-4',
      number: '第四卷',
      title: '组织与自治：多智能体协作、长程目标与人机协同源码',
      subtitle: '掌握预设配方、子智能体委派、团队看板、后台任务、长程目标续跑与安全权限审批机制',
      accent: '#B8861B',
      accentHover: '#9A6F14',
      accentLight: '#FDF5E0',
      accentMuted: '#DDA938',
      badge: '编排与安全篇 · 第 059–076 讲'
    },
    {
      id: 'vol-5',
      number: '第五卷',
      title: '全栈桥梁：Typert 网关、插件化 Web 客户端与双语 SDK',
      subtitle: '打通编译期类型图 RPC、全插槽化浏览器 UI、Electron 桌面宿主以及 TS/Python 进程外 SDK',
      accent: '#D95B43',
      accentHover: '#BE4B35',
      accentLight: '#FDECEA',
      accentMuted: '#E89585',
      badge: '全栈与多端篇 · 第 077–092 讲'
    },
    {
      id: 'vol-6',
      number: '第六卷',
      title: '大师之道：DSH 工程设计理念、防御式模式与 AX 工程学',
      subtitle: '提炼六大架构第一性原理、防御式编码准则、代理体验（AX）设计与机械化质量门禁体系',
      accent: '#1E6B7B',
      accentHover: '#16525F',
      accentLight: '#E3F1F4',
      accentMuted: '#5299A8',
      badge: '设计哲学篇 · 第 093–110 讲'
    }
  ];

  /**
   * 18 个章节与 110 讲完整课程表
   */
  const CHAPTERS = [
    {
      id: 'ch-01',
      volumeId: 'vol-1',
      number: '第 1 章',
      title: '什么是 AI 智能体运行底座（Harness）？',
      summary: '重塑对 AI 软件工程的第一直觉：理解大模型与运行底座的分工，掌握全插件架构的五块基石。',
      lessons: [
        {
          id: 'p001',
          num: '001',
          title: '大脑与躯干：为什么光有大语言模型干不了工程活？',
          subtitle: '看清大模型的物理边界，理解 Harness（智能体运行底座）如何赋予模型记忆、双手与安全护栏',
          metaphor: '玻璃缸里的超级大脑与全套外骨骼机甲',
          tags: ['Harness', 'LLM', 'Agent Loop', '数据闭环'],
          repoPaths: ['docs/architecture.md', 'packages/core/agent/src', 'packages/llm/llm/src']
        },
        {
          id: 'p002',
          num: '002',
          title: '初识 DeepSeek Harness：五种运行形态全景导览',
          subtitle: '一套插件底座如何同时变身为 Web 应用、桌面客户端、无头命令行、双语 SDK 与编辑器服务',
          metaphor: '同一款模块化底盘拼装出的轿车、越野车与工程车',
          tags: ['Profile', 'Web', 'Desktop', 'Headless', 'SDK', 'ACP'],
          repoPaths: ['docs/architecture.md', 'apps/cli/src', 'packages/util/official-bundles/src']
        },
        {
          id: 'p003',
          num: '003',
          title: '打破特权内核：全插件框架 Cordis 的五个核心直觉',
          subtitle: '连主循环本身都是普通插件——理解无特权中心架构如何让系统每一处都能替换与扩展',
          metaphor: '标准导轨配电箱里的模块化断路器',
          tags: ['Cordis', 'Plugin', 'Service', '无特权内核'],
          repoPaths: ['docs/cordis-primer.md', 'vendor/cordis/src', 'packages/core/agent-loop/src']
        },
        {
          id: 'p004',
          num: '004',
          title: '共享上下文（Context）与依赖注入：插件如何找到彼此？',
          subtitle: '告别手写启动顺序：看插件如何通过 ctx 服务键名与 inject 声明自动完成装配连接',
          metaphor: '医院手术室里的标准化器械挂架与术前就位清单',
          tags: ['Context', 'inject', 'Service Registry', '解耦'],
          repoPaths: ['docs/cordis-primer.md', 'vendor/cordis/src', 'packages/core/tools/src']
        },
        {
          id: 'p005',
          num: '005',
          title: '可逆副作用（Reversible Effects）：卸载插件为何不留残渣？',
          subtitle: '每一项工具注册、提示词注入与事件监听都自带退订开关，实现干净利落的热重载与销毁',
          metaphor: '舞台剧组的快拆布景卡扣与撤场复原机制',
          tags: ['ctx.effect', 'Disposer', 'HMR', '生命周期'],
          repoPaths: ['docs/cordis-primer.md', 'packages/core/system-prompt/src', 'packages/boot/hmr/src']
        },
        {
          id: 'p006',
          num: '006',
          title: '积木式装机：Profile、Bundle 与 Patch 如何拼出一台智能体',
          subtitle: '追踪空列表如何叠加基础包、形态包与用户补丁，生成最终运行的插件配置树',
          metaphor: '摄影师镜头前的多层滤镜叠装环',
          tags: ['Profile', 'Bundle', 'cordis.patch.yml', '配置合成'],
          repoPaths: ['packages/bundle/base', 'packages/bundle/web-app', 'packages/boot/app-boot/src']
        }
      ]
    },
    {
      id: 'ch-02',
      volumeId: 'vol-1',
      number: '第 2 章',
      title: '跟拍一句话的奇幻漂流：单轮对话端到端数据流',
      summary: '顺着时间线一步步追踪：当你输入一句话按下回车，数据在内部经历了哪十个关键站点。',
      lessons: [
        {
          id: 'p007',
          num: '007',
          title: '按下回车的那一毫秒：从用户输入到收件箱认领的数据起点',
          subtitle: '看清消息排队、唤醒信号与 turn/start 开启，理解为什么并发发消息也绝不会乱序丢包',
          metaphor: '银行叫号大厅的取号票箱与窗口认领屏',
          tags: ['Inbox', 'turn/start', '消息排队', '认领机制'],
          repoPaths: ['docs/architecture.md', 'packages/core/agent-loop/src', 'packages/core/agent/src']
        },
        {
          id: 'p008',
          num: '008',
          title: '上场前的全身披挂：系统提示词与工具清单的动态组装',
          subtitle: '每次向大模型发起请求前，运行底座如何把角色指令、工作区规则与可用工具打包成一份说明书',
          metaphor: '宇航员出舱前按任务定制的随身装备背包',
          tags: ['System Prompt', 'Tool Schema', '快照锁定', 'step/start'],
          repoPaths: ['packages/core/system-prompt/src', 'packages/core/tools/src', 'packages/core/agent-loop/src']
        },
        {
          id: 'p009',
          num: '009',
          title: '流式吐字的双轨制：界面实时闪烁流与落盘定格消息',
          subtitle: '揭秘为什么聊天窗口能逐字丝滑跳动，同时底层历史账本又能保持整洁原子性落盘',
          metaphor: '电视台现场直播信号流与赛后归档母带',
          tags: ['llm/stream', 'assistant-stream', 'assistant/message', '双轨流'],
          repoPaths: ['docs/architecture.md', 'packages/llm/llm/src', 'packages/core/agent-loop/src']
        },
        {
          id: 'p010',
          num: '010',
          title: '模型决定动手：工具调用如何穿过安检门执行并拿回结果',
          subtitle: '追踪 tool/call 从解析参数、前置审批拦截、真实运行到封装 tool/result 回传的全流程',
          metaphor: '海关双通道查验岗与封闭作业区',
          tags: ['tool/call', 'tools/pre-execute', 'tool/result', '执行管线'],
          repoPaths: ['docs/tool-execution-pipeline.md', 'packages/core/tools/src', 'packages/shell/tool-bash/src']
        },
        {
          id: 'p011',
          num: '011',
          title: '步（Step）与轮（Turn）的呼吸律动：何时继续，何时交卷？',
          subtitle: '彻底分清 Step（单次模型往返）与 Turn（完整任务回合）的嵌套关系与结束判定条件',
          metaphor: '外科医生的单次器械动作与整台手术缝合收尾',
          tags: ['Step', 'Turn', 'turn-stopping', '循环控制'],
          repoPaths: ['docs/architecture.md', 'docs/agent-lifecycle.md', 'packages/core/agent-loop/src']
        },
        {
          id: 'p012',
          num: '012',
          title: '急刹车与故障保护：点击停止或断网重试时数据流怎么走？',
          subtitle: '解析 AbortSignal 取消信号传播、未提交消息回退以及重试期间锁定配置的确定性保障',
          metaphor: '高铁紧急制动连锁阀与轨道安全复位锁',
          tags: ['Cancellation', 'AbortSignal', 'Retry', 'assistant/attempt'],
          repoPaths: ['packages/core/agent-loop/src', 'packages/llm/llm-retry/src', 'docs/subsystems/core.md']
        }
      ]
    },
    {
      id: 'ch-03',
      volumeId: 'vol-1',
      number: '第 3 章',
      title: '记忆的账本与三大事件神经网：数据靠什么留存和流转？',
      summary: '掌握贯穿全仓库的两大核心支柱：事件溯源会话日志（Session Log）与五模式类型化事件总线。',
      lessons: [
        {
          id: 'p013',
          num: '013',
          title: '只追加的时光机：为什么会话日志是唯一的事实来源？',
          subtitle: '像复式记账本一样只往末尾记新账：断电恢复、历史回放与分支克隆都从同一份日志长出来',
          metaphor: '会计师事务所只准增记、严禁涂改的复式总账本',
          tags: ['Session Log', 'Append-Only', 'Event Sourcing', '事实来源'],
          repoPaths: ['docs/subsystems/session.md', 'packages/core/session/src', 'packages/session/session-persistence/src']
        },
        {
          id: 'p014',
          num: '014',
          title: '模型可见即落盘：聊天记录是如何从事件流实时推导出来的？',
          subtitle: '凡是喂给大模型看的一字一句都必须在日志中有迹可循，揭秘 deriveMessages 投影机制',
          metaphor: '胶片放映机把底片帧序列实时投射成银幕画面',
          tags: ['Model-visible', 'deriveMessages', '消息投影', '可重现性'],
          repoPaths: ['docs/architecture.md', 'packages/core/session/src', 'packages/session/message-quotes/src']
        },
        {
          id: 'p015',
          num: '015',
          title: '三大事件域各司其职：会话事件、智能体事件与能力事件',
          subtitle: '一张地图分清哪些事件用来永久存档、哪些用来半路拦截运行态、哪些用来给底层能力挂策略',
          metaphor: '城市里的档案馆公报、交警对讲频道与水电网传感信号',
          tags: ['Session Event', 'Agent Event', 'Capability Event', '扩展边界'],
          repoPaths: ['docs/event-producer-consumer.md', 'packages/core/session/src', 'packages/core/agent/src']
        },
        {
          id: 'p016',
          num: '016',
          title: '五种广播信号灯：Emit、Parallel、Serial、Bail 与 Waterfall',
          subtitle: '不等待通知、并行齐发、排队串行、一票否决与层层包裹——五种事件派发模式全景图解',
          metaphor: '乐团指挥的五种手势：齐奏、独奏接力、紧急叫停与声部叠音',
          tags: ['Dispatch Mode', 'emit', 'parallel', 'serial', 'bail', 'waterfall'],
          repoPaths: ['docs/cordis-primer.md', 'vendor/cordis/src', 'packages/core/agent/src']
        },
        {
          id: 'p017',
          num: '017',
          title: '洋葱圈拦截术：瀑布流监听器为什么必须调用 next()？',
          subtitle: '看懂环绕式中间件的委托链条：漏写 next() 如何直接截断下游，短路的正确时机又在哪里',
          metaphor: '机场安检传送带上的多道串联扫描仪',
          tags: ['Waterfall', 'next()', 'Middleware', '短路决策'],
          repoPaths: ['docs/cordis-primer.md', 'packages/core/tools/src', 'packages/guard/timeout-policy/src']
        },
        {
          id: 'p018',
          num: '018',
          title: '能力接缝（Capability Seam）初体验：三角色拆分如何实现无痛换芯？',
          subtitle: '认识服务定义（Definition）、服务提供者（Provider）与消费者（Consumer）的黄金三角结构',
          metaphor: '国标三孔插座标准、发电供电局与家用电器',
          tags: ['Capability Seam', 'Definition', 'Provider', 'Consumer'],
          repoPaths: ['docs/capability-seams.md', 'packages/fs/fs/src', 'packages/fs/fs-local/src', 'packages/fs/tool-fs/src']
        }
      ]
    },
    {
      id: 'ch-04',
      volumeId: 'vol-2',
      number: '第 4 章',
      title: '微内核底座与会话账本源码精读',
      summary: '深入 vendor/、util/brand 与 core/session 源码，逐行读懂类型安全标识、作用域隔离与事件日志引擎。',
      lessons: [
        {
          id: 'p019',
          num: '019',
          title: '走进 vendor/cordis：服务基类与依赖注入在源码里长什么样？',
          subtitle: '精读 Cordis Service 挂载流程与上下文原型链，看几十行核心代码如何撑起整座插件大厦',
          metaphor: '钟表机芯里的主夹板与齿轮轴孔定位销',
          tags: ['vendor/cordis', 'Service', 'Context', '源码精读'],
          repoPaths: ['vendor/cordis/src', 'vendor/README.md']
        },
        {
          id: 'p020',
          num: '020',
          title: '品牌化标识 Branded<B>：用类型系统杜绝把 SessionId 传成 AgentId',
          subtitle: '零运行时开销的编译期防呆锁：剖析 util/brand 如何给普通字符串打上不可混用的专属钢印',
          metaphor: '外形相似但齿槽各异的专柜防呆钥匙',
          tags: ['Branded', 'TypeScript', '类型安全', '跨边界ID'],
          repoPaths: ['packages/util/brand/src', 'packages/core/session/src']
        },
        {
          id: 'p021',
          num: '021',
          title: '智能体专属领地 core/scope：把能力精准圈定在单个会话内',
          subtitle: '当子智能体只需要临时挂载一套专属工具时，Scoped 注册原语如何避免污染全局上下文',
          metaphor: '实验室里的独立无菌手套箱',
          tags: ['core/scope', 'agent.ctx', '作用域隔离', '局部注册'],
          repoPaths: ['packages/core/scope/src', 'docs/subsystems/scope.md']
        },
        {
          id: 'p022',
          num: '022',
          title: '解剖 SessionEventMap：每一条持久化事件信封里装了哪些字段？',
          subtitle: '精读会话事件信封结构、声明合并（Declaration Merging）扩展机制与 ignorable 兼容标记',
          metaphor: '盖有时间戳、编号与挂号等级的标准邮政信封',
          tags: ['SessionEventMap', 'Declaration Merging', 'ignorable', '事件契约'],
          repoPaths: ['packages/core/session/src', 'docs/subsystems/session.md']
        },
        {
          id: 'p023',
          num: '023',
          title: '历史重演引擎 deriveMessages()：从扁平事件流折叠出多轮对话',
          subtitle: '逐行跟踪系统消息替换、用户消息追加、助手回复与工具结果配对是如何纯函数合成的',
          metaphor: '乐高说明书按步骤编号把散件拼成完整模型',
          tags: ['deriveMessages', '纯函数折叠', '消息历史', '插件投影'],
          repoPaths: ['packages/core/session/src', 'docs/subsystems/session.md']
        },
        {
          id: 'p024',
          num: '024',
          title: '会话分叉（Fork）与前缀落盘：在任意回合克隆平行实验分支',
          subtitle: '解析 inheritedEventCount 与父前缀持久化先决条件，看会话分支如何安全创建',
          metaphor: '古树主干在确定年轮处分生出的新枝条',
          tags: ['Session Fork', 'inheritedEventCount', 'isSeeded', '分支历史'],
          repoPaths: ['packages/core/session/src', 'packages/core/agent-loop/src']
        }
      ]
    },
    {
      id: 'ch-05',
      volumeId: 'vol-2',
      number: '第 5 章',
      title: '提示词组装、工具管线与智能体主循环源码',
      summary: '直击 DSH 跳动的心脏：拆解 system-prompt、tools、agent 接口与 agent-loop 的每一处关键精密齿轮。',
      lessons: [
        {
          id: 'p025',
          num: '025',
          title: '活体说明书 core/system-prompt：分段组装与增量更新源码',
          subtitle: '看系统提示词如何收集各插件贡献的段落，智能判断是追加增量变更还是在压缩后重建头部',
          metaphor: '活页夹笔记本的章节插页与变更修订签',
          tags: ['system-prompt', 'systemUpdates', '增量追加', '缓存友好'],
          repoPaths: ['packages/core/system-prompt/src', 'docs/subsystems/system-prompt.md']
        },
        {
          id: 'p026',
          num: '026',
          title: '工具注册表与快照 ToolStep：为什么单步内绝不中途换工具？',
          subtitle: '对比原生工具注册表与 PTC 注册表，读懂 ToolStep 冻结机制如何守护模型缓存与重试一致性',
          metaphor: '航班起飞前签派封存的载重平衡舱单',
          tags: ['core/tools', 'ToolStep', 'tool-registry-native', '重试一致性'],
          repoPaths: ['packages/core/tools/src', 'packages/core/tool-registry-native/src', 'docs/subsystems/tools.md']
        },
        {
          id: 'p027',
          num: '027',
          title: '三段式工具管线：pre-execute、execute 与 post-execute 源码',
          subtitle: '深入 ctx.tools.execute() 内部，看参数校验、权限拦截、执行计时与结果后处理如何串联',
          metaphor: '制药厂的原料质检、无菌灌装与成品贴标三道车间',
          tags: ['tools/pre-execute', 'tools/execute', 'tools/post-execute', 'HarnessError'],
          repoPaths: ['packages/core/tools/src', 'docs/tool-execution-pipeline.md']
        },
        {
          id: 'p028',
          num: '028',
          title: '契约与驱动分离：core/agent 如何让 agent-loop 也成为可换插件？',
          subtitle: '为什么所有周边插件只依赖 ctx.agents 而不准直接引用 AgentLoop？读懂核心解耦边界',
          metaphor: '汽车方向盘踏板标准接口与舱盖下可更换的汽油或电动引擎',
          tags: ['core/agent', 'AgentRegistry', '接口契约', '依赖倒置'],
          repoPaths: ['packages/core/agent/src', 'packages/core/agent-loop/src']
        },
        {
          id: 'p029',
          num: '029',
          title: '拆解 AgentLoop 生命周期：初始化回滚、创建门闩与优雅停机',
          subtitle: '精读创建失败自动回滚、串行等待 agent/created 以及停机时先取消在途任务再释放资源的铁律',
          metaphor: '深海潜艇的下潜舱门联锁与上浮减压程序',
          tags: ['AgentLoop', 'agent/created', '初始化回滚', '优雅停机'],
          repoPaths: ['packages/core/agent-loop/src', 'packages/core/agent-loop/README.md']
        },
        {
          id: 'p030',
          num: '030',
          title: '步前准入关卡 agent/pre-step：消息改写、拒绝与请求序列源码',
          subtitle: '看监听器如何审查认领到的消息、触发 startsRequestSeries 开启新请求头或无步关闭空回合',
          metaphor: '登机口检票员核验登机牌、升舱改签或劝返空行程旅客',
          tags: ['agent/pre-step', 'startsRequestSeries', 'request/header', '准入控制'],
          repoPaths: ['packages/core/agent-loop/src', 'docs/architecture.md']
        },
        {
          id: 'p031',
          num: '031',
          title: '缺席补齐机制：步骤异常中断时如何补录缺失的 tool/result？',
          subtitle: '大模型协议严禁有 tool_call 却无对应结果——看主循环如何在崩溃或取消时自动缝合账本缺口',
          metaphor: '图书馆借阅登记簿在闭馆清点时自动补盖的未归还注销章',
          tags: ['Missing Tool Results', '异常恢复', '协议不变量', 'agent-loop'],
          repoPaths: ['packages/core/agent-loop/src', 'packages/core/agent-loop/README.md']
        },
        {
          id: 'p032',
          num: '032',
          title: '循环卫士 packages/guard：重复调用提醒与超时熔断器源码',
          subtitle: '不改一行主循环代码，纯靠事件监听治好大模型死循环原地打转与工具卡死两大顽疾',
          metaphor: '跑步机上的心率过载蜂鸣器与安全磁吸急停夹',
          tags: ['repeat-tool-reminder', 'timeout-policy', '防死循环', '超时控制'],
          repoPaths: ['packages/guard/repeat-tool-reminder/src', 'packages/guard/timeout-policy/src']
        }
      ]
    },
    {
      id: 'ch-06',
      volumeId: 'vol-2',
      number: '第 6 章',
      title: '大模型统一适配层与持久化演进源码',
      summary: '深入 llm/、session/ 与 session-query/，揭开多厂商流式协议对齐、Zstd 压缩代数迁移与全文检索的秘密。',
      lessons: [
        {
          id: 'p033',
          num: '033',
          title: '统一模型方言 llm/llm：消息词表、思维链与流式帧协议源码',
          subtitle: '解剖 prepareCall 与标准流式事件帧，看思考过程（Reasoning）、正文与工具调用如何同流传输',
          metaphor: '联合国同声传译中心统一使用的标准中间信号频道',
          tags: ['llm/llm', 'prepareCall', 'Reasoning', '流式词表'],
          repoPaths: ['packages/llm/llm/src', 'docs/subsystems/llm-streaming.md']
        },
        {
          id: 'p034',
          num: '034',
          title: '提供商适配器实战：DeepSeek 与多模型适配器如何抹平接口差异？',
          subtitle: '走进 llm-deepseek 与 llm-pi-ai 源码，看不同大模型的 SSE 数据块如何精准映射为内部帧',
          metaphor: '多国插头旅行转换器内部精密的电压与引脚重排电路',
          tags: ['llm-deepseek', 'llm-pi-ai', 'Adapter', 'SSE 解析'],
          repoPaths: ['packages/llm/llm-deepseek/src', 'packages/llm/llm-pi-ai/src', 'packages/llm/token-meter/src']
        },
        {
          id: 'p035',
          num: '035',
          title: '内嵌流结算：assistant/message 与失败记录 assistant/attempt',
          subtitle: '为什么成功回复内嵌紧凑时间流，而失败或重试请求单独记为 attempt？读懂零污染审计账本',
          metaphor: '正式装订成册的定稿合同与单独归档备查的废稿袋',
          tags: ['assistant/message', 'assistant/attempt', '紧凑时间流', '审计追踪'],
          repoPaths: ['packages/core/session/src', 'packages/core/agent-loop/src']
        },
        {
          id: 'p036',
          num: '036',
          title: '永不覆写历史的升级术：JSONL.zstd 存储与相邻代迁移链源码',
          subtitle: '剖析 session.vN.jsonl.zstd 并行共存机制与 v0→v1→v2→v3→v4 单步纯函数升级流水线',
          metaphor: '博物馆保存古籍原件并在旁陈列新译勘误本的文物规程',
          tags: ['session-persistence-jsonl', 'zstd', '相邻代迁移', 'SESSION_FORMAT_VERSION'],
          repoPaths: ['packages/session/session-persistence-jsonl/src', 'packages/session/session-format-v3-to-v4/src', 'docs/session-format-status.md']
        },
        {
          id: 'p037',
          num: '037',
          title: '状态投影接缝 session-projection：从事件流增量折叠业务视图',
          subtitle: '读懂注册生命周期与 snapshot() 读取契约，看标题、大纲与统计数据如何从同一条日志派生',
          metaphor: '证券交易所实时行情大盘从逐笔成交单自动汇总K线图',
          tags: ['session-projection', 'snapshot()', 'session-turn-outline', '增量折叠'],
          repoPaths: ['packages/session/session-projection/src', 'packages/session/session-turn-outline/src', 'docs/subsystems/session-projection.md']
        },
        {
          id: 'p038',
          num: '038',
          title: '海量会话检索 session-query：逻辑语料库、谱系树与 SQLite 全文索引',
          subtitle: '如何在成千上万条历史会话中毫秒级定位关键词并还原分叉族谱？精读 SQLite FTS 索引器实现',
          metaphor: '大型国家图书馆的电子检索目录卡与家谱族系图',
          tags: ['session-query', 'session-query-sqlite', 'FTS', '会话谱系'],
          repoPaths: ['packages/session-query/session-query/src', 'packages/session-query/session-query-sqlite/src', 'docs/subsystems/session-query.md']
        }
      ]
    },
    {
      id: 'ch-07',
      volumeId: 'vol-3',
      number: '第 7 章',
      title: '进程、终端、沙盒与远程执行世界源码',
      summary: '探索智能体伸向操作系统的双手：看子进程、Shell、伪终端、系统级沙盒与远程 SSH 如何共享同一个执行世界。',
      lessons: [
        {
          id: 'p039',
          num: '039',
          title: '子进程树管家 subprocess：为什么只杀父进程会留下僵尸孤儿？',
          subtitle: '精读 subprocess-local 与跨平台进程组清理逻辑，看 DSH 如何确保任务取消后片甲不留',
          metaphor: '连根拔起整株藤蔓而非只剪断地面主茎的园艺铲',
          tags: ['subprocess', '进程树清理', 'Process Group', '并发安全'],
          repoPaths: ['packages/subprocess/subprocess/src', 'packages/subprocess/subprocess-local/src', 'docs/subsystems/subprocess.md']
        },
        {
          id: 'p040',
          num: '040',
          title: '显式边界典范 shell：从 Request 到 Spec 的两阶段解析源码',
          subtitle: '深入学习全仓库引以为傲的模板设计：为什么严禁在 run() 里藏默认参数，必须先调 resolve()？',
          metaphor: '建筑师先把口头需求画成精确施工蓝图（Spec），施工队再按图砌墙',
          tags: ['dsh-shell', 'Request/Spec', '显式默认值', 'tool-bash'],
          repoPaths: ['packages/shell/shell/src', 'packages/shell/bash-local/src', 'packages/shell/tool-bash/src']
        },
        {
          id: 'p041',
          num: '041',
          title: '持久伪终端 terminal：跨轮次保留现场的交互式 PTY 是如何管理的？',
          subtitle: '环境变量、虚拟环境激活状态与后台交互进程如何在多轮对话之间持续存活并按拥有者回收',
          metaphor: '工匠专属挂锁的独立工作台，下班锁门次日接着原样打磨',
          tags: ['terminal', 'PTY', '会话归属', 'terminal-bash'],
          repoPaths: ['packages/terminal/terminal/src', 'packages/terminal/terminal-bash/src', 'docs/subsystems/terminal.md']
        },
        {
          id: 'p042',
          num: '042',
          title: '给进程戴上紧箍咒 sandbox：Seatbelt、Landlock 与 bwrap 沙盒源码',
          subtitle: '拆解操作系统内核级进程限制如何在 spawn 前包裹命令行参数，锁死越界文件写入与网络外联',
          metaphor: '汽车碰撞实验室里带防爆钢化玻璃围栏的测试跑道',
          tags: ['sandbox', 'Seatbelt', 'Landlock', 'bwrap', '进程隔离'],
          repoPaths: ['packages/sandbox/sandbox/src', 'packages/sandbox/sandbox-local/src', 'packages/sandbox/sandbox-policy/src']
        },
        {
          id: 'p043',
          num: '043',
          title: '乾坤大挪移 ssh：换一套 Provider 让全套工具瞬移到远程服务器',
          subtitle: '见证能力接缝的最高光时刻：成对替换 fs-ssh、subprocess-ssh 与 sandbox-ssh 后发生了什么',
          metaphor: '外科达芬奇手术机器人跨越千里同步操控异地机械臂',
          tags: ['ssh', 'fs-ssh', 'subprocess-ssh', 'Execution World'],
          repoPaths: ['packages/ssh/ssh/src', 'packages/ssh/fs-ssh/src', 'packages/ssh/subprocess-ssh/src']
        },
        {
          id: 'p044',
          num: '044',
          title: '工作目录的真相 working-directory：切换目录为何不破坏沙盒边界？',
          subtitle: '区分项目原始根身份、当前逻辑工作目录与沙盒可写根目录，避免 cd 命令引发的权限混乱',
          metaphor: '大型园区大门通行证（根边界）与员工当前所在的楼层房间号',
          tags: ['working-directory', '沙盒写根', '项目身份', '路径解析'],
          repoPaths: ['packages/session/working-directory/src', 'docs/subsystems/working-directory.md']
        },
        {
          id: 'p045',
          num: '045',
          title: '编程式工具调用 ptc-runtime：让模型写代码批量编排百次工具调用',
          subtitle: '当逐轮对话调工具太慢太费 Token 时，沙盒 Node 运行时如何让模型用一段脚本一次性跑完复杂逻辑',
          metaphor: '从每步手工按一次计算器升级为编写一段自动批处理宏公式',
          tags: ['PTC', 'ptc-runtime', 'ptc-runtime-node', 'tool-registry-ptc'],
          repoPaths: ['packages/ptc-runtime/ptc-runtime/src', 'packages/ptc-runtime/ptc-runtime-node/src', 'packages/core/tool-registry-ptc/src']
        }
      ]
    },
    {
      id: 'ch-08',
      volumeId: 'vol-3',
      number: '第 8 章',
      title: '文件系统、代码智能与大输出治理源码',
      summary: '看智能体如何精准阅读与修改代码、利用语言服务器理解类型，并巧妙化解超大输出与长上下文危机。',
      lessons: [
        {
          id: 'p046',
          num: '046',
          title: '文件系统接缝 fs：读写改查工具与先读后写安全策略拦截源码',
          subtitle: '剖析 fs-local、精确字符串替换编辑器与 fs-observation-policy 如何防止模型盲目覆盖未读文件',
          metaphor: '外科主刀前必须先核对最新CT片才能下刀的核查制度',
          tags: ['fs', 'tool-str-replace-editor', 'fs-observation-policy', '文件安全'],
          repoPaths: ['packages/fs/fs/src', 'packages/fs/tool-str-replace-editor/src', 'packages/fs/fs-observation-policy/src']
        },
        {
          id: 'p047',
          num: '047',
          title: '给智能体装上 IDE 的眼睛 lsp：语言服务器标准输入输出桥接源码',
          subtitle: '告别纯文本正则盲猜：看 lsp-stdio 如何拉起语言服务器，为模型提供精准跳转定义与编译诊断',
          metaphor: '给建筑巡检员配发能透视墙内钢筋走向的超声波探测仪',
          tags: ['LSP', 'lsp-stdio', 'tool-lsp', '代码智能'],
          repoPaths: ['packages/lsp/lsp/src', 'packages/lsp/lsp-stdio/src', 'packages/lsp/tool-lsp/src']
        },
        {
          id: 'p048',
          num: '048',
          title: '撑爆上下文的克星 spill：超长工具输出自动溢写落盘机制源码',
          subtitle: '一条日志打印出十万行怎么办？精读 spill-policy 如何截断摘要并落盘原文件供模型按需翻阅',
          metaphor: '快递柜装不下超大件包裹时自动存入仓库并发送取件提货单',
          tags: ['spill', 'spill-local', 'spill-policy', '上下文保护'],
          repoPaths: ['packages/spill/spill/src', 'packages/spill/spill-local/src', 'packages/spill/spill-policy/src']
        },
        {
          id: 'p049',
          num: '049',
          title: '二进制附件仓库 attachment：图片与文件的哈希寻址存储源码',
          subtitle: '看截图、PDF 与多模态输入如何通过内容哈希去重校验，变成轻量引用写入会话日志',
          metaphor: '艺术品金库按指纹编码存画，账本上只流转防伪提画凭证',
          tags: ['attachment', 'attachment-local', 'Content-Addressed', '多模态'],
          repoPaths: ['packages/attachment/attachment/src', 'packages/attachment/attachment-local/src', 'docs/subsystems/attachment.md']
        },
        {
          id: 'p050',
          num: '050',
          title: '工作成果交付单 deliverables：显式文件交付与工作区变更追踪源码',
          subtitle: '模型做完任务后如何把生成的关键产物清晰呈递给用户？拆解 tool-present 与变更快照实现',
          metaphor: '装修完工时的竣工验收清单与前后实拍对比册',
          tags: ['deliverables', 'tool-present', 'workspace-changes', '产物呈递'],
          repoPaths: ['packages/deliverables/tool-present/src', 'packages/deliverables/workspace-changes/src', 'docs/subsystems/deliverables.md']
        },
        {
          id: 'p051',
          num: '051',
          title: '上下文瘦身术 compaction：逼近窗口上限时的摘要压缩与系统头重建',
          subtitle: '剖析图片卸载、陈旧工具结果修剪与摘要事件如何协同工作，让数小时超长任务不断片',
          metaphor: '长途科考队定期把几大箱原始观测纸整理成一本精装科考日志',
          tags: ['compaction', 'compaction-basic', 'compaction-image-offload', '长会话'],
          repoPaths: ['packages/compaction/compaction/src', 'packages/compaction/compaction-basic/src', 'packages/compaction/compaction-image-offload/src']
        },
        {
          id: 'p052',
          num: '052',
          title: '动态环境感知 context：AGENTS.md 指令发现、时间与引用注入源码',
          subtitle: '看目录层级规则扫描、时间戳同步与 @文件 / @会话 引用如何在入模前精准装配进上下文',
          metaphor: '飞行员进入不同国家空域时自动弹出的当地航图与气象简报',
          tags: ['agent-instructions', 'file-reference', 'time-context', '动态上下文'],
          repoPaths: ['packages/context/agent-instructions/src', 'packages/context/file-reference/src', 'packages/context/time-context/src']
        }
      ]
    },
    {
      id: 'ch-09',
      volumeId: 'vol-3',
      number: '第 9 章',
      title: '外部世界连接器与运行时自演化源码',
      summary: '打通互联网、MCP 开放协议、按需技能包、图形桌面操控与智能体运行时热挂载插件能力。',
      lessons: [
        {
          id: 'p053',
          num: '053',
          title: '联网搜索与抓取 web：搜索接缝与网页正文提纯工具源码',
          subtitle: '读懂 web 抽象层如何对接搜索引擎与 HTTP 抓取器，把杂乱 HTML 洗成干净可读的模型输入',
          metaphor: '深海采矿船捞起矿石后直接在甲板上滤除泥沙留下精矿',
          tags: ['web', 'web-fetch-http', 'tool-web', '联网检索'],
          repoPaths: ['packages/web/web/src', 'packages/web/web-fetch-http/src', 'packages/web/tool-web/src']
        },
        {
          id: 'p054',
          num: '054',
          title: '拥抱开放生态 mcp：外部 MCP 服务器如何动态映射为原生工具？',
          subtitle: '深入 mcp-client 与 mcp-manager，看进程外或远程 MCP 协议工具与资源如何热插拔接入',
          metaphor: '电脑上的雷电扩展坞，插上网线、显卡或硬盘即插即用',
          tags: ['MCP', 'mcp-client', 'mcp-manager', 'mcp-resources'],
          repoPaths: ['packages/mcp/mcp-client/src', 'packages/mcp/mcp-manager/src', 'packages/mcp/mcp-resources/src']
        },
        {
          id: 'p055',
          num: '055',
          title: '按需加载秘籍 skill：渐进式技能目录与 SKILL.md 懒加载源码',
          subtitle: '只向系统提示词注入一行技能简介，等模型真正需要时再按名展开全文——看它如何省下90% Token',
          metaphor: '急诊科医生口袋里的速查索引卡与诊室书柜里的专科诊疗手册',
          tags: ['skill', 'skill-filesystem', 'tool-skill', '渐进式披露'],
          repoPaths: ['packages/skill/skill/src', 'packages/skill/skill-filesystem/src', 'packages/skill/tool-skill/src']
        },
        {
          id: 'p056',
          num: '056',
          title: '操控桌面与浏览器 computer-use 与 browser-use：独占提供者注册源码',
          subtitle: '看视觉点击、键盘输入与无头浏览器自动化如何通过独占命名提供者安全接管图形界面',
          metaphor: '驾校副驾驶位带独立接管刹车的教练联动操纵杆',
          tags: ['computer-use', 'browser-use', 'GUI Agent', '独占注册'],
          repoPaths: ['packages/computer-use/computer-use/src', 'packages/browser-use/browser-use/src', 'docs/subsystems/browser-use.md']
        },
        {
          id: 'p057',
          num: '057',
          title: '办公文档引擎 document 与第三方连接器 connector 源码解析',
          subtitle: '揭秘 Office 公式重算渲染引擎以及飞书、钉钉、Linear、Webhook 如何把外部事件接入会话',
          metaphor: '跨国企业总台的多语种文书处理室与专线电话交换机',
          tags: ['office-kit', 'tool-document', 'connector', 'webhook'],
          repoPaths: ['packages/document/office-kit/src', 'packages/connector/feishu/src', 'packages/experimental/webhook/src']
        },
        {
          id: 'p058',
          num: '058',
          title: '运行时自我进化 extensions：智能体如何安全检视并热挂载新插件？',
          subtitle: '终极元能力揭秘：智能体自己编写或安装一个 Cordis 插件并在当前进程实时挂载生效的全链路',
          metaphor: '航天空间站机械臂在轨自主更换并接通新科学实验舱段',
          tags: ['extensions', 'cordis-host-runner', 'tool-cordis', '运行时自修改'],
          repoPaths: ['packages/extensions/cordis-host-runner/src', 'packages/extensions/tool-cordis/src', 'docs/subsystems/extensions.md']
        }
      ]
    },
    {
      id: 'ch-10',
      volumeId: 'vol-4',
      number: '第 10 章',
      title: '分身有术：预设配方、子智能体与团队协同源码',
      summary: '从单兵智能体走向专业化军团：剖析角色隔离域、父子激活树、跨智能体通信、团队任务看板与工作流。',
      lessons: [
        {
          id: 'p059',
          num: '059',
          title: '千人千面的配方单 preset：用 cordis.yml 与 isolate 造出专职专家',
          subtitle: '研究专员只读文件、代码工匠可写可测——看预设插件树与隔离域（Realm）如何按需裁剪能力集',
          metaphor: '特种部队出发前按侦察兵、工兵、医疗兵分发的专属战术背心',
          tags: ['agent-preset', 'isolate', 'persona', '角色定制'],
          repoPaths: ['packages/preset/agent-preset/src', 'packages/preset/agent-preset-registry/src', 'packages/preset/persona/src']
        },
        {
          id: 'p060',
          num: '060',
          title: '子智能体接缝 subagent：委派注册表、激活树与异构后端源码',
          subtitle: '一套接口背后既能进程内派生、分叉，也能跨产品调起 Claude Code、Codex 或外部 SDK 子智能体',
          metaphor: '总包建筑师既可派内部施工组，也可把专项工程分包给外部专业事务所',
          tags: ['subagent', 'Activation Tree', 'subagent-spawn-in-process', '异构委派'],
          repoPaths: ['packages/subagent/subagent/src', 'packages/subagent/subagent-spawn-in-process/src', 'packages/subagent/subagent-claude-code/src']
        },
        {
          id: 'p061',
          num: '061',
          title: '收件箱通信与级联打断：父子智能体如何异步对话、等待与止损？',
          subtitle: '深入 tool-subagent 与 tool-subagent-control，看后台子任务汇报唤醒与父会话取消时的级联回收',
          metaphor: '蜂群侦察蜂采蜜归巢的摇摆舞通报与蜂王撤退集结令',
          tags: ['tool-subagent', 'tool-subagent-control', '异步唤醒', '级联取消'],
          repoPaths: ['packages/subagent/tool-subagent/src', 'packages/subagent/tool-subagent-control/src', 'docs/subsystems/subagent.md']
        },
        {
          id: 'p062',
          num: '062',
          title: '共享作战室 team：根会话任务看板、认领锁与多智能体协作策略源码',
          subtitle: '当多个智能体并肩攻克大工程时，共享任务板如何防止两人改坏同一个模块并追踪依赖阻塞？',
          metaphor: '急诊手术中心墙上的实时床位调度白板与主治医师摘牌认领制',
          tags: ['agent-team', 'tool-agent-team', 'Task Board', '协同调度'],
          repoPaths: ['packages/team/agent-team/src', 'packages/team/tool-agent-team/src', 'docs/subsystems/agent-team.md']
        },
        {
          id: 'p063',
          num: '063',
          title: '后台作业管家 jobs：长耗时异步任务托管与 job_* 控制工具源码',
          subtitle: '编译大项目或跑全量测试要十分钟？看 jobs-local 如何后台托管进程并在完成时主动通知智能体',
          metaphor: '自助洗衣房里带定时完工短信提醒的滚筒洗衣机群',
          tags: ['jobs', 'jobs-local', 'tool-jobs', '后台任务'],
          repoPaths: ['packages/jobs/jobs/src', 'packages/jobs/jobs-local/src', 'packages/jobs/tool-jobs/src']
        },
        {
          id: 'p064',
          num: '064',
          title: '确定性编排引擎 workflow：把多步多智能体流水线写成受控程序',
          subtitle: '用代码确定性控制分阶段扇出（Fan-out）与结果聚合，兼顾大模型创造力与工程流水线可控性',
          metaphor: '现代化汽车总装线上精准节拍的机械臂工位传送系统',
          tags: ['workflow', 'workflow-ptc', 'tool-workflow', '流水线编排'],
          repoPaths: ['packages/workflow/workflow/src', 'packages/workflow/workflow-ptc/src', 'packages/workflow/tool-workflow/src']
        }
      ]
    },
    {
      id: 'ch-11',
      volumeId: 'vol-4',
      number: '第 11 章',
      title: '长程自治、自我规划与外围数据底座源码',
      summary: '揭秘智能体如何列清单、做方案、跨几十轮通宵死磕大目标（Goal）、定时自唤醒并管理跨会话资产。',
      lessons: [
        {
          id: 'p065',
          num: '065',
          title: '行动清单 todo：todo_write 状态机与防遗忘过期提醒源码',
          subtitle: '看结构化待办事项如何通过事件持久化，并在模型连续多步忘了更新进度时温柔拍肩提醒',
          metaphor: '机长驾驶舱里的分步飞行检查单（Checklist）与未勾项语音提示',
          tags: ['tool-todo', 'todo_write', '状态投影', '防遗忘提醒'],
          repoPaths: ['packages/todo/tool-todo/src', 'docs/subsystems/todo.md']
        },
        {
          id: 'p066',
          num: '066',
          title: '先谋后动 plan：规划协作模式的进入、权限收紧与审阅退出源码',
          subtitle: '遇到复杂需求先锁住破坏性写操作，等人类拍板方案后再放开手脚施工——精读 plan-mode 实现',
          metaphor: '房屋动工砸墙前必须由业主签字确认的效果图审图阶段',
          tags: ['plan-mode', '规划模式', '只读约束', '人机对齐'],
          repoPaths: ['packages/plan/plan-mode/src', 'docs/subsystems/plan.md']
        },
        {
          id: 'p067',
          num: '067',
          title: '不达目的不罢休 goal：长程目标持久化与 turn-stopping 自动续跑源码',
          subtitle: '深度拆解 /goal 模式背后的秘密：当模型想停下交卷时，goal-round-driver 如何审计并督促它继续推进',
          metaphor: '马拉松赛场上陪跑配速员在终点线前核验圈数并递上补给',
          tags: ['goal', 'goal-round-driver', 'agent/turn-stopping', '通宵自治'],
          repoPaths: ['packages/goal/goal/src', 'packages/goal/goal-round-driver/src', 'packages/goal/tool-goal/src']
        },
        {
          id: 'p068',
          num: '068',
          title: '定时唤醒闹钟 schedule：宿主托管的延迟跟进与周期调度源码',
          subtitle: '严禁用 sleep 阻塞线程！看宿主级调度器如何持久化定时任务并在到点时向会话注入唤醒消息',
          metaphor: '酒店前台的晨间叫醒登记簿，客人安心入睡到点准时响铃',
          tags: ['schedule', 'tool-schedule', '定时触发', '非阻塞唤醒'],
          repoPaths: ['packages/schedule/schedule/src', 'packages/schedule/tool-schedule/src', 'docs/subsystems/schedule.md']
        },
        {
          id: 'p069',
          num: '069',
          title: '非会话数据中心 storage 与工作区实体 workspace 源码解析',
          subtitle: '会话日志之外的数据存哪里？读懂键值/表单双形态存储中枢与工作区项目实体的边界划分',
          metaphor: '公司里的项目档案柜（Workspace）与行政公共物资库（Storage）',
          tags: ['storage', 'storage-sqlite', 'storage-domain', 'workspace'],
          repoPaths: ['packages/storage/storage/src', 'packages/storage/storage-sqlite/src', 'packages/workspace/workspace/src']
        },
        {
          id: 'p070',
          num: '070',
          title: '可观测性神经脉络 telemetry 与匿名身份 identity 源码',
          subtitle: '看 OpenTelemetry 指标追踪、会话级耗时统计与隐私安全的本地匿名标识如何贯穿全链路',
          metaphor: '民航客机上的飞行数据黑匣子与不记名气象探空仪编号',
          tags: ['otel', 'session-telemetry', 'anonymous-user-id', 'OpenTelemetry'],
          repoPaths: ['packages/telemetry/otel/src', 'packages/session/session-telemetry/src', 'packages/identity/anonymous-user-id/src']
        }
      ]
    },
    {
      id: 'ch-12',
      volumeId: 'vol-4',
      number: '第 12 章',
      title: '信任与边界：人类交互、权限审批、凭证安全与启动全链路',
      summary: '看智能体如何礼貌提问、守住安全审批红线、保护 API 密钥不泄漏，并完整串联起系统启动过程。',
      lessons: [
        {
          id: 'p071',
          num: '071',
          title: '斜杠命令 commands 与结构化提问 ask-user：零浪费的人机对话通道',
          subtitle: '区分不走大模型的即时人类命令与模型主动发起的多选问答卡片，看交互状态如何挂起与恢复',
          metaphor: '电梯里的直达楼层按键（斜杠命令）与快递员上门前的派送偏好确认单',
          tags: ['commands', 'tool-ask-user', 'user-questions', '人机交互'],
          repoPaths: ['packages/interaction/commands/src', 'packages/interaction/tool-ask-user/src', 'packages/interaction/user-questions/src']
        },
        {
          id: 'p072',
          num: '072',
          title: '权限审批闸门 user-approval 与权限预设 permission-presets 源码',
          subtitle: '当模型准备执行删除或越界写入时，审批流如何冻结当前工具调用并在用户点击允许后放行？',
          metaphor: '银行金库需要客户与主管双钥匙同时旋转才能开启的联锁门',
          tags: ['user-approval', 'permission-presets', '高危拦截', '安全策略'],
          repoPaths: ['packages/interaction/user-approval/src', 'packages/interaction/permission-presets/src', 'docs/subsystems/approval.md']
        },
        {
          id: 'p073',
          num: '073',
          title: '设置中心 settings：文件持久化用户配置、Schema 校验与热广播源码',
          subtitle: '用户在界面改一个开关，底层配置文件如何原子写入并即时通知所有关联插件刷新状态？',
          metaphor: '智能家居中控面板：一处调温，全屋空调与新风联动响应',
          tags: ['settings', 'atomic-write', 'Schema 校验', '配置同步'],
          repoPaths: ['packages/settings/settings/src', 'packages/util/atomic-write/src', 'docs/subsystems/settings.md']
        },
        {
          id: 'p074',
          num: '074',
          title: '绝不裸奔的密钥 credentials：凭证引用隔离与人工授权流源码',
          subtitle: '为什么会话日志和配置里只准存凭证引用（Reference）而不准出现明文 API Key？精读安全边界',
          metaphor: '酒店门卡：卡内只有房间授权号，退房即失效，绝不把机械总钥匙交给住客',
          tags: ['credentials', 'credentials-local', 'authorization', '密钥保护'],
          repoPaths: ['packages/credentials/credentials/src', 'packages/credentials/credentials-local/src', 'packages/credentials/authorization/src']
        },
        {
          id: 'p075',
          num: '075',
          title: '账号体系 account 与现场反馈采集 feedback 源码解析',
          subtitle: '看 DeepSeek 账号登录态如何严格锁在宿主侧使用，以及单条回复点赞点踩如何关联上下文归档',
          metaphor: '仅限柜台内侧核验的VIP印鉴与餐厅每道菜旁附带的品鉴反馈签',
          tags: ['deepseek-account', 'deepseek-auth', 'message-feedback', '宿主隔离'],
          repoPaths: ['packages/account/deepseek-account/src', 'packages/account/deepseek-auth/src', 'packages/feedback/message-feedback/src']
        },
        {
          id: 'p076',
          num: '076',
          title: '装机启动全链路 boot：从敲下 dsh 命令到整棵插件树激活就绪',
          subtitle: '把前四卷拼成完整闭环：追踪命令行解析、Profile 合成、Loader 加载与插件市场事务的启动全过程',
          metaphor: '火箭发射前从燃料加注、各级点火自检到升空入轨的倒计时总控程序',
          tags: ['cmdline', 'app-boot', 'plugin-manager', '启动全链路'],
          repoPaths: ['packages/boot/cmdline/src', 'packages/boot/app-boot/src', 'packages/boot/plugin-manager/src']
        }
      ]
    },
    {
      id: 'ch-13',
      volumeId: 'vol-5',
      number: '第 13 章',
      title: '零手写胶水代码：Typert 类型图与远程 BFF 网关源码',
      summary: '看 DSH 如何消灭前后端接口不一致顽疾：用编译期类型图自动驱动跨网络边界校验与远程方法调用。',
      lessons: [
        {
          id: 'p077',
          num: '077',
          title: '编译期魔法 typert：把 TypeScript 类型编译成运行时可读的类型图',
          subtitle: 'TypeScript 编译后类型就擦除了？看 typert/generator 如何提取类型结构并注入运行时校验注册表',
          metaphor: '把易融化的冰雕提前翻模铸成永久保留细节的青铜母模',
          tags: ['typert', 'Type Graph', '运行时校验', '编译期生成'],
          repoPaths: ['packages/typert/generator/src', 'packages/typert/protocol/src', 'packages/typert/registry/src']
        },
        {
          id: 'p078',
          num: '078',
          title: '远程网关 api：@Remote 服务方法如何自动完成 JSON 边界校验与暴露？',
          subtitle: '走进 api/remotes 与 api/gateway，看后端服务如何零样板代码变成类型安全的远程 RPC 端点',
          metaphor: '带自动尺寸过磅扫描仪的跨国通关快件通道',
          tags: ['api/gateway', 'api/remotes', '@Remote', 'BFF'],
          repoPaths: ['packages/api/remotes/src', 'packages/api/gateway/src', 'packages/api/session-controller/src']
        },
        {
          id: 'p079',
          num: '079',
          title: '宿主服务层 host：目录选择器、静态资源托管与认证守卫源码',
          subtitle: '剖析 Web 宿主服务器如何处理令牌鉴权、桌面认证、原生/网页目录选择切换与插件清单服务',
          metaphor: '写字楼一层的门禁前台、访客登记处与收发室',
          repoPaths: ['packages/host/webserver/src', 'packages/host/directory-picker/src', 'packages/host/authentication-token/src'],
          tags: ['webserver', 'directory-picker', 'authentication-token', 'Host']
        },
        {
          id: 'p080',
          num: '080',
          title: '高性能画面桥 shared-texture：宿主与客户端如何零拷贝共享渲染帧？',
          subtitle: '当文档预览或远程画面需要高帧率呈现时，抽象共享纹理服务与客户端桥接插件如何协同工作',
          metaphor: '演播厅隔壁导播间通过双层隔音观察窗直接看到现场画面',
          tags: ['shared-texture', '帧转发', '渲染桥接', '零拷贝'],
          repoPaths: ['packages/shared-texture/shared-texture/src', 'docs/subsystems/shared-texture.md']
        },
        {
          id: 'p081',
          num: '081',
          title: '单入口铁律 verify-application-entrypoints：严禁私开后门启动路径',
          subtitle: '精读入口门禁脚本源码，理解为什么全仓库所有可执行文件都被严格分类并强制收口于 dsh Profile',
          metaphor: '古城墙只设正门验关通行，严禁各家私自在城墙根凿洞出入',
          tags: ['verify-application-entrypoints', 'Application Launch', '架构门禁', '收口治理'],
          repoPaths: ['scripts/verify-application-entrypoints.ts', 'docs/architecture.md']
        }
      ]
    },
    {
      id: 'ch-14',
      volumeId: 'vol-5',
      number: '第 14 章',
      title: '连 UI 都是全插件的：Web 客户端架构源码',
      summary: '进入浏览器端 packages/client/：看第二个 Cordis 插件世界如何用插槽、纯投影节点与严格国际化拼出完整界面。',
      lessons: [
        {
          id: 'p082',
          num: '082',
          title: '浏览器里的 Cordis 世界：Web 客户端外壳、Wire 连接线与远程代理',
          subtitle: '前端不再是一坨耦合巨石——看 client/web 与 remote-connection 如何在浏览器里拉起插件树并代理后端服务',
          metaphor: '远洋轮船驾驶台上的电传操纵杆，拨动刻度即精准同步机舱引擎',
          tags: ['client/web', 'remote-connection', '对象代理', '前端微内核'],
          repoPaths: ['packages/client/web/src', 'packages/client/connection/src', 'packages/client/remote-connection/src']
        },
        {
          id: 'p083',
          num: '083',
          title: '插槽化界面 ui-slots：侧边栏、顶栏与输入框如何像乐高一样拼装？',
          subtitle: '新增一个功能面板无需修改主布局文件！精读插槽注册机制与 50+ 个 ui-* 插件的协作方式',
          metaphor: '宜家洞洞板收纳墙：挂钩、置物架与工具盒按孔位自由增减',
          tags: ['ui-slots', 'ui-layout', 'ui-sidebar', '组件解耦'],
          repoPaths: ['packages/client/ui-slots/src', 'packages/client/ui-layout/src', 'packages/client/ui-sidebar-right/src']
        },
        {
          id: 'p084',
          num: '084',
          title: '聊天流渲染管线 ui-conversation：从原始事件到工具卡片的纯派生',
          subtitle: '看 ConversationNodeDefinition 如何把枯燥的日志事件流映射为丰富的思考折叠框、代码差异与工具卡片',
          metaphor: '乐谱排版软件把MIDI音符事件流自动渲染成带强弱记号的五线谱',
          tags: ['ui-conversation', 'ui-tool', 'ConversationNode', '纯视图派生'],
          repoPaths: ['packages/client/ui-conversation/src', 'packages/client/ui-tool/src', 'docs/subsystems/conversation.md']
        },
        {
          id: 'p085',
          num: '085',
          title: '实时跟拍与历史回放合一：增量流帧如何与持久化日志无缝交接？',
          subtitle: '不闪屏、不重影、不断流——精读实时流事件在结算瞬间如何平滑移交控制权给已落盘消息节点',
          metaphor: '接力赛跑道上高速奔跑的400米交接棒区，速度零顿挫完成换手',
          tags: ['Session Follow', '流式交接', '无闪烁渲染', 'ui-session'],
          repoPaths: ['packages/client/ui-session/src', 'packages/client/ui-chat/src', 'docs/architecture.md']
        },
        {
          id: 'p086',
          num: '086',
          title: '国际化硬门禁 client/locale：为什么前端代码里写不进半个硬编码单词？',
          subtitle: '结合 client/locale 与 verify-client-ui-i18n 门禁，看类型化多语言词典如何在编译与检查双阶段锁死文案质量',
          metaphor: '活字印刷厂只准从标准字盘检字排版，严禁工匠私刻木头散字上机',
          tags: ['client/locale', 'i18n', 'verify-client-ui-i18n', '多语言字典'],
          repoPaths: ['packages/client/locale/src', 'scripts/verify-client-ui-i18n.ts']
        },
        {
          id: 'p087',
          num: '087',
          title: '纯浏览器沙盘 webworker-runtime：把整套底座塞进 WebWorker 运行',
          subtitle: '无需后端服务器也能跑完整 PR 预览？揭秘虚拟文件系统（VFS）与浏览器线程内运行时的精妙置换',
          metaphor: '把整座微缩生态雨林封进一只自给自足的玻璃生态球',
          tags: ['webworker-runtime', 'VFS', '纯前端预览', '架构验证'],
          repoPaths: ['packages/experimental/webworker-runtime/src', 'packages/experimental/webworker-packer/src']
        }
      ]
    },
    {
      id: 'ch-15',
      volumeId: 'vol-5',
      number: '第 15 章',
      title: '桌面端封装与跨语言 SDK 生态源码',
      summary: '走出浏览器，看 DSH 如何打包为原生签名桌面应用，以及如何通过 JSON-RPC 服务 TypeScript、Python 与 IDE 生态。',
      lessons: [
        {
          id: 'p088',
          num: '088',
          title: 'Electron 桌面应用 apps/desktop：内置运行时隔离与 Node IPC 握手',
          subtitle: '看桌面端如何管理专属 profiles/desktop、动态分配本地端口并安全注入认证信息激活同一个 Web 页面',
          metaphor: '自带独立发电机的移动房车，既能接市政水电也能野外独立运转',
          tags: ['apps/desktop', 'desktop-host', 'Electron', 'Node IPC'],
          repoPaths: ['apps/desktop/README.md', 'apps/desktop-host/src', 'packages/host/authentication-desktop/src']
        },
        {
          id: 'p089',
          num: '089',
          title: '进程外 TypeScript SDK：JSON-RPC 双向协议与子进程生命周期托管',
          subtitle: '为什么官方 SDK 选择拉起独立 dsh 子进程而非进程内裸挂插件？精读 packages/sdk 协议、服务端与客户端',
          metaphor: '通过标准防爆潜望镜与对讲管操控隔壁隔离舱里的反应堆',
          tags: ['packages/sdk', 'JSON-RPC', 'sdk/protocol', '进程隔离'],
          repoPaths: ['packages/sdk/protocol/src', 'packages/sdk/server/src', 'packages/sdk/client/src']
        },
        {
          id: 'p090',
          num: '090',
          title: '极简树特例 sdk-minimal：唯一不叠加 dsh-base 的精简画像源码',
          subtitle: '对比全功能 sdk 画像与极简 sdk-minimal 配置包，看如何按最小依赖集手工雕琢一棵嵌入式运行树',
          metaphor: '卸下所有舒适内饰与音响、只保留引擎车架与方向盘的场地方程式赛车',
          tags: ['sdk-minimal', 'dsh-base', '最小依赖集', '嵌入式智能体'],
          repoPaths: ['packages/bundle/sdk-minimal', 'packages/bundle/sdk-app', 'docs/architecture.md']
        },
        {
          id: 'p091',
          num: '091',
          title: 'Python SDK 与二进制分发 python/：跨语言投影对齐的工程艺术',
          subtitle: '剖析平台专属 Runtime Wheel 打包方案，看 Python 客户端如何与 TypeScript SDK 保持严格的事件语义一致',
          metaphor: '同一部国际公约的中法双语正式文本，逐条对应绝无歧义',
          tags: ['python/sdk', 'sdk-runtime', '跨语言对齐', '快照验证'],
          repoPaths: ['python/sdk/src', 'python/README.md', 'docs/testing.md']
        },
        {
          id: 'p092',
          num: '092',
          title: '编辑器自动化协议 packages/acp：面向 IDE 集成的无头服务端源码',
          subtitle: '看 Agent Client Protocol 如何桥接代码编辑器与 DSH 智能体会话，实现零 UI 耦合的自动化编程接入',
          metaphor: '数控机床背后的标准化工业总线接口，任何品牌上位机插上即可联动加工',
          tags: ['ACP', 'packages/acp', 'bundle/acp-app', 'IDE 集成'],
          repoPaths: ['packages/acp/acp/src', 'packages/bundle/acp-app']
        }
      ]
    },
    {
      id: 'ch-16',
      volumeId: 'vol-6',
      number: '第 16 章',
      title: 'DSH 六大架构第一性原理：为什么顶尖智能体底座这样设计？',
      summary: '跳出具体包与代码行，提炼决定大型 AI 系统生死存亡的六条顶层架构哲学与权衡取舍。',
      lessons: [
        {
          id: 'p093',
          num: '093',
          title: '哲学一：可替换性高于继承——全插件对称架构如何消灭上帝类？',
          subtitle: '剖析传统面向对象框架越演进核心越臃肿的宿命，看对称插件树如何让第 100 个功能像第 1 个一样干净',
          metaphor: '用标准集装箱码头替代焊死为一体的巨型特种货轮',
          tags: ['对称架构', '组合优于继承', '可替换性', '反腐败设计'],
          repoPaths: ['docs/architecture.md', 'docs/cordis-primer.md', 'packages/core/agent-loop/src']
        },
        {
          id: 'p094',
          num: '094',
          title: '哲学二：能力接缝（Capability Seam）三元论——拆与合的黄金边界',
          subtitle: '什么时候该拆成三个独立包，什么时候允许合并？深入研读能力接缝演化法则与依赖单向铁律',
          metaphor: '电网标准接口：电厂与家电各自升级换代而墙上插座十年不变',
          tags: ['Capability Seam', '包拆分法则', '演化独立性', '架构治理'],
          repoPaths: ['docs/capability-seams.md', 'packages/README.md', 'scripts/product-package-policy.ts']
        },
        {
          id: 'p095',
          num: '095',
          title: '哲学三：单一事实来源——事件溯源与纯投影为何能根治状态混乱？',
          subtitle: '只要存两份可变状态，迟早有一天对不上账！看“唯一落盘日志 + 纯函数折叠视图”如何降维打击状态 Bug',
          metaphor: '天文台唯一的原子钟母钟与全楼自动同步的子钟表盘',
          tags: ['Single Source of Truth', 'Event Sourcing', '纯投影', '状态一致性'],
          repoPaths: ['docs/defensive-patterns/README.md', 'docs/defensive-patterns/conversation-and-session.md', 'packages/session/session-projection/src']
        },
        {
          id: 'p096',
          num: '096',
          title: '哲学四：显式优于隐式——拒绝隐藏默认值、拒绝硬编码、配错就地报错',
          subtitle: '为什么“贴心地兜底静默跳过”是大型系统的万恶之源？领悟 Loud Fail-Fast 与全配置化设计心法',
          metaphor: '药品配伍禁忌报警器：剂量存疑立刻停机鸣笛，绝不自作主张减半注射',
          tags: ['Fail-Fast', '无硬编码可调项', '显式解析', 'dsh-error-handling'],
          repoPaths: ['packages/util/error/src', 'packages/shell/shell/src', 'docs/core-guidelines/general.md']
        },
        {
          id: 'p097',
          num: '097',
          title: '哲学五：信任内部静态类型，严守外部物理边界——告别防御性冗余代码',
          subtitle: '分清进程内类型安全区与 JSON/网络/磁盘/模型输出物理边界：在该校验处铜墙铁壁，在内部清爽纯粹',
          metaphor: '国际机场外围严密的边防海关与候机隔离区内免检自由通行的走廊',
          tags: ['边界校验', 'Trust TypeScript', 'Schemastery', 'Typert'],
          repoPaths: ['docs/defensive-patterns/general.md', 'docs/core-guidelines/data-exchange.md', 'vendor/schemastery/src']
        },
        {
          id: 'p098',
          num: '098',
          title: '哲学六：零妥协的前向演进——只增不改的数据迁移与预稳定同步升级',
          subtitle: '既不背负向下兼容历史死代码的包袱，又绝不弄丢用户任何一个旧版本会话文件——看 DSH 如何兼得鱼与熊掌',
          metaphor: '城市地铁扩建新线换乘站，保留老站历史风貌同时用单向扶梯无缝接入高铁网',
          tags: ['演进策略', '持久化确认门禁', '升级指南', '零死代码'],
          repoPaths: ['docs/cookbook/reviewing-persistence-type-changes.md', 'docs/session-format-status.md', 'packages/session/session-format-catalog/src']
        }
      ]
    },
    {
      id: 'ch-17',
      volumeId: 'vol-6',
      number: '第 17 章',
      title: '防御式工程模式与 DSH 核心编码准则精讲',
      summary: '结合真实反例与找茬挑战，逐条吃透 DSH 从数百次代码审查中淬炼出的硬核防御式模式。',
      lessons: [
        {
          id: 'p099',
          num: '099',
          title: '事件驱动生命周期 vs 轮询泥潭（准则 B.1 & B.2）',
          subtitle: '为什么严禁写定时器轮询智能体忙闲？为什么严禁把独立扩展项写死在一个大数组配置里？',
          metaphor: '门铃触发唤醒 vs 每隔三秒跑去猫眼往外瞄一眼的焦虑守门人',
          tags: ['Core Guidelines B.1', 'Core Guidelines B.2', '事件驱动', '去中心化注册'],
          repoPaths: ['docs/core-guidelines/backend.md', 'packages/core/agent/src']
        },
        {
          id: 'p100',
          num: '100',
          title: '无回调公共接口（准则 G.2）与精确契约表达规范',
          subtitle: '剖析公共方法传入回调函数带来的重入、异常归属与退订泄漏灾难，掌握结构化返回值与事件替代方案',
          metaphor: '窗口取餐牌呼叫制度替代让顾客把私家车钥匙塞进后厨口袋',
          tags: ['Core Guidelines G.2', '接口设计', '精确术语', '所有权边界'],
          repoPaths: ['docs/core-guidelines/general.md', 'docs/defensive-patterns/general.md']
        },
        {
          id: 'p101',
          num: '101',
          title: '并发、取消与销毁顺序防御模式：根治竞态条件与早产释放惨案',
          subtitle: '当消费者还在用数据库连接时提供者先卸载了怎么办？精读 Cordis 生命周期逆序析构与并发锁模式',
          metaphor: '拆脚手架必须严格从顶层往下拆，绝不允许先抽掉一层承重立柱',
          tags: ['并发安全', '逆序析构', '生命周期审计', '竞态防御'],
          repoPaths: ['docs/defensive-patterns/general.md', 'packages/core/agent-loop/src']
        },
        {
          id: 'p102',
          num: '102',
          title: '远程网关与客户端组件防御模式：守住业务归属与派生状态纯洁性',
          subtitle: 'API 层只做转发与校验不藏业务规则；前端组件绝不把 props 拷进本地 state 造成双份陈旧数据',
          metaphor: '透明快递分拣中心只负责验单投递，绝不私拆包裹篡改里面商品',
          tags: ['remote-and-api', 'client-components', '状态派生', '职责单一'],
          repoPaths: ['docs/defensive-patterns/remote-and-api.md', 'docs/defensive-patterns/client-components.md']
        },
        {
          id: 'p103',
          num: '103',
          title: '源码平面与产物平面隔离：百包大型 Monorepo 如何零构建秒跑测试？',
          subtitle: '解剖 tsconfig paths 源码直连与 Host/Client 编译器双面孔（Compiler Faces）工程布局',
          metaphor: '设计院蓝图审阅室（源码平面）与工厂成品出货港（产物平面）分道通行',
          tags: ['Source Plane', 'Artifact Plane', 'Compiler Faces', 'Monorepo'],
          repoPaths: ['docs/development.md', 'docs/defensive-patterns/package-surface.md', 'tsconfig.json']
        },
        {
          id: 'p104',
          num: '104',
          title: '堵死类型逃生舱：零新增 as unknown 与单语句受控空 catch 门禁',
          subtitle: '看 verify-empty-catch 与 unknown 强转基线门禁如何逼着开发者写出真正严谨的错误处理代码',
          metaphor: '大楼消防通道严禁私自用铁丝捆死常开防火门，每处豁免必须挂牌登记',
          tags: ['verify-empty-catch', 'no-unknown-casts', '类型纪律', '静态分析'],
          repoPaths: ['scripts/verify-empty-catch.ts', 'packages/util/error/src']
        }
      ]
    },
    {
      id: 'ch-18',
      volumeId: 'vol-6',
      number: '第 18 章',
      title: '面向 AI 时代的工程学：代理体验（AX）、机械化门禁与实战总演练',
      summary: '站在人与 AI 共同维护超大型代码库的时代前沿，掌握 AX 设计、确定性快照回放与全套架构落地实战。',
      lessons: [
        {
          id: 'p105',
          num: '105',
          title: '什么是代理体验（AX）？给大模型写的工具说明书（准则 P.1）怎么写？',
          subtitle: '工具描述就是模型的用户界面！精读准则 P.1 与 agent-experience 技能，学会写出零歧义、高命中的 Schema',
          metaphor: '给盲降飞行员设计的仪表盘：每个旋钮触感分明、刻度自带防呆量程说明',
          tags: ['Agent Experience', 'Core Guidelines P.1', 'Tool Schema', '提示词工程'],
          repoPaths: ['docs/core-guidelines/prompt.md', '.agents/skills/agent-experience/SKILL.md', 'packages/fs/tool-fs/src']
        },
        {
          id: 'p106',
          num: '106',
          title: '可自愈报错与渐进式上下文设计：如何让 AI 犯错后一步自己改对？',
          subtitle: '报错只写“Invalid input”会让模型陷入死胡同——看 HarnessError 如何把原因与修复指引直接喂回模型',
          metaphor: '导航仪偏航时直接播报“前方100米右转调头”，而非只亮红灯提示“走错了”',
          tags: ['HarnessError', '可自愈报错', '上下文效率', '工具反馈'],
          repoPaths: ['packages/util/error/src', '.agents/skills/dsh-error-handling/SKILL.md', 'packages/fs/tool-str-replace-editor/src']
        },
        {
          id: 'p107',
          num: '107',
          title: '凡立规则必配门禁（准则 G.3）：解剖 scripts/ 下 40+ 个自动化守护神',
          subtitle: '文档里的口头约定三天就会腐化，只有跑在 CI 里的脚本永不疲倦——巡礼 DSH 的自动化架构门禁矩阵',
          metaphor: '全自动罐头生产线上的激光克重仪、金属探测仪与气密性剔除臂',
          tags: ['Core Guidelines G.3', 'run-gates.ts', '架构守护', '静态门禁'],
          repoPaths: ['scripts/run-gates.ts', 'docs/core-guidelines/general.md', 'scripts/product-package-policy.ts']
        },
        {
          id: 'p108',
          num: '108',
          title: '无密钥确定性回放测试（Keyless Snapshot Replay）：驯服随机的 AI 测试',
          subtitle: '不需要 API Key、不花一分钱、毫秒级重放真实会话并比对模型输入与终端输出——精读快照测试底座',
          metaphor: '风洞实验室里可精确复现每一阵历史飓风参数的气流发生器',
          tags: ['session-snapshot', 'llm-replay', '确定性测试', '测试金字塔'],
          repoPaths: ['packages/test-support/session-snapshot/src', 'packages/test-support/llm-replay/src', 'docs/testing.md']
        },
        {
          id: 'p109',
          num: '109',
          title: '架构决策记录（Agent Notes）与反思维链泄漏：让代码库永葆清澈',
          subtitle: '记录“为什么选此方案”的持久决策，剔除“上次改错了这次修一下”的过程残渣——读懂工程记忆管理术',
          metaphor: '城市规划馆只陈列定稿蓝图与地质论证报告，及时清走施工期的草稿纸团',
          tags: ['Agent Notes', '反思维链泄漏', '文档预算', '知识沉淀'],
          repoPaths: ['.agents/notes/README.md', '.agents/skills/dsh-prose-standard/SKILL.md', 'docs/AGENTS.md']
        },
        {
          id: 'p110',
          num: '110',
          title: '全书大贯通毕业实战：从零设计并接入一个完整的 DSH 能力插件',
          subtitle: '融会贯通 110 讲全部心法：亲历接缝三角色设计、数据流规划、事件挂载、UI 卡片派生与门禁验收全流程！',
          metaphor: '学徒出师独立锻造并装配一枚严丝合缝嵌入天文钟的新月相齿轮组',
          tags: ['毕业实战', '全链路贯通', 'Adding a Tool', 'Adding a Package'],
          repoPaths: ['docs/cookbook/adding-a-package.md', 'docs/cookbook/adding-a-tool.md', 'docs/cookbook/extension-cookbook.md']
        }
      ]
    }
  ];

  /**
   * 展平后的全部 110 讲有序列表，附带自动计算的上一讲 / 下一讲与所属卷章引用
   */
  const LESSONS = [];
  CHAPTERS.forEach((ch) => {
    const vol = VOLUMES.find((v) => v.id === ch.volumeId);
    ch.lessons.forEach((lesson) => {
      LESSONS.push({
        ...lesson,
        chapterId: ch.id,
        chapterNumber: ch.number,
        chapterTitle: ch.title,
        volumeId: vol.id,
        volumeNumber: vol.number,
        volumeTitle: vol.title,
        accent: vol.accent,
        accentHover: vol.accentHover,
        accentLight: vol.accentLight,
        accentMuted: vol.accentMuted
      });
    });
  });

  LESSONS.forEach((lesson, idx) => {
    lesson.index = idx + 1;
    lesson.total = LESSONS.length;
    lesson.prev = idx > 0 ? { id: LESSONS[idx - 1].id, num: LESSONS[idx - 1].num, title: LESSONS[idx - 1].title } : null;
    lesson.next = idx < LESSONS.length - 1 ? { id: LESSONS[idx + 1].id, num: LESSONS[idx + 1].num, title: LESSONS[idx + 1].title } : null;
  });

  /**
   * 全书精选核心术语大白话词典（供 glossary.html 及跨页检索使用）
   */
  const GLOSSARY = [
    { term: 'Harness（智能体运行底座）', category: '核心概念', def: '包裹在大语言模型外围的整套工程系统，负责管理记忆账本、拼装提示词、执行工具、隔离沙盒与拦截权限，相当于给大脑配齐躯干与安全护栏。' },
    { term: 'Cordis（全插件微内核框架）', category: '核心概念', def: 'DSH 底层采用并内置维护的插件框架。系统没有特权内核，所有能力（含模型适配、工具、甚至主循环本身）都是平等挂载的插件。' },
    { term: 'Context / ctx（共享上下文）', category: '核心概念', def: '插件之间共享的服务注册中心。插件通过 ctx.tools、ctx.llm 等固定键名提供或获取能力，解耦具体实现类。' },
    { term: 'inject（服务依赖声明）', category: '核心概念', def: '插件声明自己启动前必须等待哪些上游服务就绪的字段，框架据此自动决定激活顺序，无需手工编排启动脚本。' },
    { term: 'Reversible Effect（可逆副作用）', category: '核心概念', def: '通过 ctx.effect() 注册的任何工具、提示词段落或事件监听器都会返回清理函数，插件卸载或热重载时自动逆序撤销，不留脏状态。' },
    { term: 'Profile（运行画像）', category: '启动与装配', def: '存储在用户主目录中的命名运行配置（如 web、headless、sdk、sdk-minimal、acp），定义了叠加哪些 Bundle 与本地补丁。' },
    { term: 'Bundle（配置包）', category: '启动与装配', def: '可复用的 Cordis 插件配置层及其依赖代码包（如 dsh-base 底座包、dsh-web-app 网页应用包），上层可用补丁按行号 ID 覆盖替换。' },
    { term: 'Patch / cordis.patch.yml（配置补丁）', category: '启动与装配', def: '叠加在基础 Bundle 之上的增量修改层，可按插件行 ID 替换配置、禁用某个插件或插入新插件。' },
    { term: 'Turn（任务轮次 / 回合）', category: '数据流与循环', def: '从认领用户输入开启（turn/start），经历零到多个模型交互步（Step），直到模型无需继续调用工具且无新消息欠账时闭合（turn/end）的完整周期。' },
    { term: 'Step（模型执行步）', category: '数据流与循环', def: 'Turn 内部的单次循环单元：包含一次向大模型的请求流式响应，加上该次响应所触发的全部工具调用执行。' },
    { term: 'Inbox（收件箱队列）', category: '数据流与循环', def: '托管用户输入与外部注入消息的缓冲队列投影，负责在步前有序认领消息，并在步启动失败时安全退回未消费输入。' },
    { term: 'ToolStep（单步工具快照）', category: '数据流与循环', def: '在每一步开始前冻结锁定的可用工具集合与 Schema，确保网络抖动重试期间发送给模型的工具定义绝对一致。' },
    { term: 'Session Log（会话事件日志）', category: '记忆与持久化', def: '只追加写入（Append-Only）的持久化事件序列，是模型历史、前端聊天界面、会话恢复与分支克隆的唯一事实来源。' },
    { term: 'deriveMessages（历史消息推导）', category: '记忆与持久化', def: '纯函数折叠器：遍历持久化的 SessionEvent 日志，实时拼装还原出发送给大模型的标准多轮对话消息数组。' },
    { term: 'Session Projection（会话状态投影）', category: '记忆与持久化', def: '订阅已提交的会话事件并增量折叠出业务只读快照（如轮次大纲、待办状态、统计计数）的标准扩展机制。' },
    { term: 'Adjacent Migration（相邻代迁移）', category: '记忆与持久化', def: '会话存储格式升级策略：每个迁移包只负责 vN 到 vN+1 的纯转换，写入时在原文件旁生成新版本号文件，绝不覆盖或删除旧版历史文件。' },
    { term: 'Waterfall（瀑布流事件）', category: '事件机制', def: '环绕式拦截中间件模式。监听器接收参数与 next 委托函数，调用 next() 将处理权传给下一环，不调 next() 则直接短路拍板。' },
    { term: 'Capability Seam（能力接缝）', category: '架构哲学', def: '将一项可替换能力拆分为服务定义（Definition）、服务提供者（Provider）与消费者（Consumer）三个角色的设计范式。' },
    { term: 'Execution World（执行世界）', category: '执行与安全', def: '成套配对的文件系统、子进程与沙盒提供者组合。将三者同时切换为 SSH 提供者，即可让所有上层工具透明迁移到远程主机运行。' },
    { term: 'Request / Spec Split（请求与规格分离）', category: '架构哲学', def: '包边界显式化模板：调用方传入允许缺省的 Request，实现方先通过显式 resolve(request) 补齐为字段完备的 Spec，再交由执行函数运行。' },
    { term: 'Branded<B>（品牌化类型标识）', category: '类型安全', def: '利用 TypeScript 交叉类型给底层同为 string 的不同业务 ID（如 SessionId、ToolCallId）打上编译期专属标签，防止跨边界混传。' },
    { term: 'Spill（超长输出溢写）', category: '上下文治理', def: '当工具返回内容超过阈值时，自动将完整输出写入本地临时文件，仅向模型返回精简头尾预览与文件读取指引，防止撑爆上下文窗口。' },
    { term: 'Compaction（上下文压缩）', category: '上下文治理', def: '当长对话接近模型 Token 上限时，通过卸载历史大图、修剪旧工具输出并生成结构化摘要事件来释放上下文空间的机制。' },
    { term: 'PTC（Programmatic Tool Calling，编程式工具调用）', category: '执行与安全', def: '让大模型编写一段在受限 Node/Python 沙盒中运行的脚本，在脚本内循环或并发调用多个工具并汇总结果，大幅减少模型往返轮次。' },
    { term: 'Preset（智能体预设配方）', category: '多智能体协作', def: '由独立 cordis.yml 定义的会话级插件与人设组合，配合 isolate 隔离域可为不同子智能体定制专属工具集与模型策略。' },
    { term: 'Typert（运行时类型图）', category: '全栈与多端', def: '在编译期提取 TypeScript 接口结构生成紧凑类型图，在运行时驱动远程 RPC 参数自动校验与序列化的基础设施。' },
    { term: 'Slots（客户端界面插槽）', category: '全栈与多端', def: 'Web 客户端声明的命名 UI 挂载孔位（如侧边栏标签、输入框工具栏），各 ui-* 功能插件向插槽注册组件而不互相耦合。' },
    { term: 'Agent Experience / AX（代理体验）', category: 'AI 工程学', def: '以 AI 智能体作为核心使用者的接口设计学科：关注工具 Schema 自解释性、渐进式信息加载以及报错信息的可自愈指引能力。' },
    { term: 'HarnessError（结构化底座错误）', category: 'AI 工程学', def: '携带明确错误码、本地化说明与可操作修复提示的标准错误类，用于预期的工具执行失败与受控边界报错。' },
    { term: 'Keyless Snapshot Replay（无密钥快照回放）', category: 'AI 工程学', def: '将真实大模型交互录制为静态夹具，测试时无需联网和 API Key 即可重放整条产品配置管线，精确校验发给模型的请求与终端输出。' }
  ];

  const COURSE_DATA = {
    title: 'DeepSeek Harness 深度交互式架构教材',
    subtitle: '从零代码数据流直觉、56 个包分组核心源码精读，到全插件 AI 智能体工程设计哲学',
    version: '2026 完整出版级精校版',
    totalPages: LESSONS.length + 2,
    totalLessons: LESSONS.length,
    volumes: VOLUMES,
    chapters: CHAPTERS,
    lessons: LESSONS,
    glossary: GLOSSARY
  };

  root.DSH_COURSE = COURSE_DATA;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = COURSE_DATA;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
