import "@/styles/story.css";

type Landscape = "water" | "plant" | "animal" | "people" | "community";

function Acacia({ transform }: { transform: string }) {
  return (
    <g transform={transform}>
      <path fill="#594236" d="M-8 0L-3-50L-31-82L1-59L23-96L7-57L46-78L5-45L9 0Z" />
      <path
        fill="#357655"
        d="M-74-78Q-65-99-43-98Q-32-124 4-111Q31-125 50-99Q74-96 79-77Q47-72 23-78Q-2-65-25-78Q-44-70-74-78"
      />
      <path
        fill="#66a15a"
        d="M-72-82Q-65-99-43-98Q-32-124 4-111Q31-125 50-99Q66-98 73-88Q25-98-13-86Q-38-93-72-82"
      />
    </g>
  );
}

function Valley() {
  return (
    <>
      <path fill="#d4eef4" d="M0 0H640V480H0Z" />
      <circle cx="514" cy="103" r="62" fill="#fff4ce" />
      <path
        fill="#f9ffff"
        d="M0 104Q22 90 41 96Q64 53 103 79Q127 75 139 96L213 104ZM400 126Q418 115 437 118Q457 93 486 115L568 126Z"
      />
      <path
        fill="none"
        stroke="#4b7581"
        strokeWidth="3"
        strokeLinecap="round"
        d="M318 68q13 0 17 9q5-12 19-13M364 48q9 0 13 6q6-9 15-10"
      />
      <path
        fill="#94c3b7"
        d="M0 215Q53 193 106 201L266 253L382 222L462 226L582 176L640 171V350H0Z"
      />
      <path fill="#68a488" d="M0 196C131 221 145 253 328 246S536 230 640 208V334H0Z" />
      <path fill="#b5c374" d="M0 278Q268 218 640 274V480H0Z" />
      <Acacia transform="translate(569 263) scale(.74)" />
      <Acacia transform="translate(606 266) scale(.42)" />
      <Acacia transform="translate(33 276) scale(.6)" />
      <g transform="translate(373 228)">
        <path fill="#fff4cc" d="M0 13H64V39H0ZM72-2H145V38H72Z" />
        <path fill="#dc9c57" d="M40 13H64V39H40ZM113-2H145V38H113Z" />
        <path fill="#af512a" d="M-8 13L8-2H54L70 13ZM62-2L87-24H123L154-2Z" />
        <path fill="#623f38" d="M22 21H32V39H22ZM83 9H95V38H83ZM121 10H132V21H121Z" />
      </g>
      <path fill="#5c9449" d="M0 271Q197 302 320 277T640 257V480H0Z" />
      <path fill="#989f39" d="M0 270L303 317L640 269V480H0Z" />
      <path fill="#d4cc77" d="M0 288Q281 285 640 343V418H0Z" />
      <path fill="#79c5d0" d="M292 273Q56 312 360 310T640 390V368Q610 295 354 302T292 273Z" />
      <path fill="#f5d19b" d="M0 351Q133 304 340 341T640 342V480H0Z" />
      <path fill="#d19760" d="M0 419Q185 384 385 429T640 419V480H0Z" />
      <path fill="#8d5a41" d="M0 455Q177 422 331 452T640 448V480H0Z" />
      <path
        fill="#ffd78e"
        d="M25 433l25-3-7 6ZM315 433l24 3-21 4ZM464 451l40 3-35 4ZM571 426l27-2-21 6Z"
      />
    </>
  );
}

function Water({ growing }: { growing: boolean }) {
  return (
    <g className={growing ? "tap tap-left" : "tap"}>
      <ellipse fill="#b87747" cx="94" cy="374" rx="85" ry="10" />
      <path fill="#244e63" d="M46 374V100Q46 81 66 81H98Q110 81 110 97V374Z" />
      <path fill="#49798c" d="M46 374V100Q46 81 66 81H79V374Z" />
      <path fill="#103e52" d="M26 354H130V374H26ZM100 114H121V177H100Z" />
      <path
        fill="var(--color-water)"
        d="M119 129H158Q165 111 187 116Q201 118 209 129H238Q281 129 281 177V210H242V182Q242 166 231 166H209Q201 181 182 181Q165 181 158 166H119Z"
      />
      <path
        fill="#55b9ca"
        d="M120 135H162Q179 108 205 135H235Q274 135 274 176V194H265V175Q263 144 237 144H120Z"
      />
      <path fill="#103e52" d="M173 120V91H190V120ZM235 194H287V210H235Z" />
      <rect x="135" y="78" width="94" height="16" rx="8" fill="var(--color-water)" />
      <rect x="245" y="197" width="40" height="4" rx="2" fill="#8fd9e6" />
      <ellipse fill="#82d8df" cx="261" cy="372" rx="100" ry="13" />
      <ellipse
        fill="none"
        className="drop-ring"
        stroke="#fff"
        strokeWidth="4"
        cx="261"
        cy="372"
        rx="69"
        ry="10"
      />
      <g className="drop">
        <path
          fill="var(--color-water)"
          d="M261 252C254 268 244 277 244 288A17 17 0 0 0 278 288C278 277 268 268 261 252Z"
        />
        <path
          stroke="#c8fbff"
          strokeWidth="4"
          strokeLinecap="round"
          fill="none"
          d="M254 280Q245 294 259 298"
        />
      </g>
    </g>
  );
}

function Sprout() {
  return (
    <g>
      <path
        className="soil-stream"
        fill="none"
        d="M251 376Q332 365 360 396T454 412"
        pathLength="1"
        stroke="#63c6d4"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <path fill="#ab5c29" d="M425 381Q430 344 463 369Q463 395 425 381" />
      <path
        fill="none"
        stroke="#fff4bd"
        strokeWidth="4"
        d="M447 373Q461 395 436 407L429 431M442 404L411 410M453 383Q479 406 479 430L510 450M479 430L466 449"
        className="root-draw"
        pathLength="1"
      />
      <g className="shoot">
        <path fill="#086245" d="M442 377C446 329 407 286 452 215C425 284 464 327 452 377Z" />
        <g className="leaf leaf-west">
          <path fill="var(--color-plant)" d="M438 284Q335 284 312 165Q423 169 438 284" />
          <path fill="#76af45" d="M312 165Q423 169 438 284Q372 201 312 165" />
        </g>
        <g className="leaf leaf-east">
          <path fill="var(--color-plant)" d="M437 258C450 167 496 130 572 124Q564 243 437 258" />
          <path fill="#9ac34a" d="M437 258C450 167 496 130 572 124Q497 171 437 258" />
        </g>
      </g>
    </g>
  );
}

function Cattle() {
  return (
    <g>
      <ellipse cx="318" cy="397" rx="230" ry="12" fill="#aa764e" opacity=".65" />
      <path
        fill="#bc966f"
        d="M156 241L180 309L151 368L147 393H168L167 375L209 314L216 256ZM316 259L343 382L340 392H364L354 373L356 249Z"
      />
      <g className="cattle-tail">
        <path fill="none" stroke="#d59662" strokeWidth="9" d="M167 167Q127 162 121 229T100 316" />
        <path fill="#61372c" d="M107 300Q81 314 86 352Q111 336 107 300" />
      </g>
      <path
        fill="#fff2d7"
        d="M150 163Q172 151 210 161Q304 173 332 134Q357 99 381 139Q400 169 445 189L466 234Q440 250 431 271Q424 284 413 291Q407 302 393 295L394 368L406 398H381L371 313L362 278Q293 304 214 273L191 310L207 397H184L165 321Q155 312 152 292Q151 272 139 236Q122 180 150 163Z"
      />
      <path
        fill="#ebcfa3"
        d="M142 235Q180 255 218 224L212 252Q302 290 365 244L373 198Q371 259 392 288L419 281Q414 300 394 295V368L386 351L362 278Q285 306 214 273L191 310L199 358L180 307Q196 286 186 250Z"
      />
      <path
        fill="var(--color-earth)"
        d="M136 213Q126 143 206 161Q187 170 191 192T159 228ZM312 151Q336 137 345 123Q362 107 378 135Q352 134 346 156Q339 178 315 175ZM249 164Q262 180 248 198T224 199Q214 195 213 162Z"
      />
      <path
        fill="#543a32"
        d="M180 385H204L213 398H184ZM378 385H401L412 398H381ZM341 384H361L368 393H339ZM147 383H165L175 393H146Z"
      />
      <g className="cattle-head">
        <path fill="#624636" d="M485 199Q524 157 515 125Q541 168 496 207Z" />
        <path
          fill="#fff2d7"
          d="M429 182Q453 165 483 180Q506 187 509 219L547 266L534 286L482 270Q460 266 438 249L418 229Z"
        />
        <path
          fill="var(--color-earth)"
          d="M446 179Q485 166 501 196L488 205Q480 226 461 226L432 211Q405 212 384 189Q417 177 446 194Z"
        />
        <path
          fill="#684136"
          d="M442 194Q409 175 414 125Q428 170 462 183ZM441 203Q405 184 393 191Q412 208 441 203"
        />
        <path
          fill="#50403c"
          d="M515 260Q525 250 542 258Q561 270 538 289L514 283Q502 276 515 260Z"
        />
        <path
          fill="none"
          stroke="#513f34"
          strokeWidth="3"
          strokeLinecap="round"
          d="M487 263Q505 279 530 275"
        />
        <ellipse cx="477" cy="212" rx="7" ry="5" fill="#302831" />
        <circle cx="480" cy="210" r="2" fill="white" />
        <ellipse cx="534" cy="266" rx="5" ry="3" fill="#251f23" />
      </g>
    </g>
  );
}

function Conversation() {
  return (
    <>
      <g>
        <path
          fill="#763721"
          d="M123 250L147 212L148 163Q153 95 216 114Q243 123 245 163L259 191L248 198L246 222Q242 238 211 231L203 276Z"
        />
        <path fill="#512c27" d="M211 231L207 254L180 210Z" />
        <path
          fill="#14394c"
          d="M129 210C68 184 106 119 136 93Q195 62 240 106L250 151Q212 130 178 170Q165 154 152 170Q144 180 153 204Z"
        />
        <path
          fill="#d67832"
          d="M101 174Q67 95 134 68Q183 44 210 89Q244 84 258 141Q238 130 219 133Q155 133 101 174Z"
        />
        <path
          fill="#ffcc70"
          d="M91 122Q163 55 239 101Q169 75 91 142ZM94 158Q144 95 244 117Q174 114 109 166Z"
        />
        <path
          fill="none"
          stroke="#301e20"
          strokeWidth="4"
          strokeLinecap="round"
          d="M213 160Q225 155 234 160M245 208Q231 207 227 203"
        />
        <circle cx="226" cy="171" r="4" fill="#261c20" />
        <circle cx="157" cy="198" r="7" fill="#f4d482" />
        <path
          fill="var(--color-earth)"
          d="M29 480L47 337Q49 270 125 225Q153 264 206 254Q273 285 276 351L279 480Z"
        />
        <path fill="#78321b" d="M147 480L172 313Q190 381 223 424L259 480Z" />
        <path
          fill="#ffc16d"
          d="M101 240Q146 289 213 263L232 275Q143 318 83 256ZM63 316L86 337L103 315L127 336L145 311L147 330L127 356L105 336L85 357L62 338Z"
        />
      </g>
      <g>
        <path
          fill="#985031"
          d="M505 253L475 213L482 156Q461 105 398 121L381 175L368 196L380 201L382 225Q390 238 413 232L412 282Z"
        />
        <path fill="#753620" d="M413 232L413 252L451 213Z" />
        <path
          fill="#252534"
          d="M382 161Q362 145 378 125Q379 98 411 96Q445 75 472 101Q500 102 501 130Q522 149 495 178L476 203L465 177Q450 161 443 184L428 164L430 147Q406 156 382 146Z"
        />
        <path
          stroke="#321d22"
          strokeWidth="4"
          strokeLinecap="round"
          fill="none"
          d="M391 167Q402 163 412 168M381 212L400 208"
        />
        <circle cx="398" cy="177" r="4" fill="#1c1c23" />
        <path
          fill="var(--color-primary)"
          d="M360 480L357 333Q360 283 412 254L426 304L492 230L559 265Q592 278 598 343L622 480Z"
        />
        <path
          fill="#083e88"
          d="M398 262L421 330L508 239L492 230L426 304L412 254ZM549 326L530 389L547 480H573Z"
        />
        <g fill="none" stroke="#102e4f" strokeWidth="8" strokeLinecap="round">
          <path d="M484 226Q530 246 511 336M413 246Q386 250 385 300" />
          <path
            stroke="#d3f3fa"
            strokeWidth="5"
            d="M385 300Q366 361 399 350L405 342M385 300Q418 315 403 333"
          />
        </g>
        <circle cx="511" cy="336" r="17" fill="#114477" />
        <circle cx="511" cy="336" r="12" fill="white" />
        <path fill="#95bfe9" d="M237 372L368 357L451 454L317 466Z" />
        <path fill="white" d="M255 378L360 367L430 447L323 456Z" />
        <path fill="#164571" d="M274 365L331 359L345 377L289 382Z" />
        <path
          fill="#985031"
          d="M591 374Q612 431 586 459Q564 482 438 470L384 462L364 428L378 417L419 436L451 429L540 413L542 395Z"
        />
      </g>
    </>
  );
}

function Grass({ transform }: { transform: string }) {
  return (
    <g transform={transform}>
      <path
        fill="#2e6a43"
        d="M0 0Q-12-34-42-51Q-10-46-1-24Q-16-65-9-74Q7-52 6-22Q21-57 45-53Q22-34 14-4Z"
      />
      <path fill="#709732" d="M0 0L-27-27Q-8-24 4-8L24-31L15-4Z" />
    </g>
  );
}

export function HealthLandscape({ stage }: { stage: Landscape }) {
  return (
    <svg
      aria-hidden="true"
      className="health-landscape"
      viewBox="0 0 640 480"
      data-health-landscape={stage}
    >
      <Valley />
      {stage === "water" || stage === "plant" ? (
        <>
          <Water growing={stage === "plant"} />
          {stage === "plant" ? <Sprout /> : null}
        </>
      ) : null}
      {stage === "animal" ? <Cattle /> : null}
      {stage === "people" ? <Conversation /> : null}
      {stage === "community" ? (
        <>
          <g transform="translate(333 156) scale(.51)">
            <Cattle />
          </g>
          <g transform="translate(-20 175) scale(.64)">
            <Conversation />
          </g>
          <g transform="translate(258 182) scale(.72)">
            <Sprout />
          </g>
        </>
      ) : null}
      <Grass transform="translate(22 451) scale(1.5)" />
      <Grass transform="translate(612 428)" />
      <Grass transform="translate(577 449) scale(.62)" />
    </svg>
  );
}
