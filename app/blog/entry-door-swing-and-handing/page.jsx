import Link from "next/link";
import DoorGuideArticle,{GuideFigure} from "@/components/DoorGuideArticle";
import styles from "@/components/DoorGuideArticle.module.css";
import {createPageMetadata} from "@/lib/metadata";
const title="Inswing vs Outswing Doors: Confirm Handing";
const description="Compare inswing and outswing entry doors with four original cutaway-room diagrams. Describe hinge position from outside and confirm the swing on your project drawing.";
const path="/blog/entry-door-swing-and-handing";
export const metadata=createPageMetadata({title,description,path,image:"/assets/images/guides/swing-room-card.webp",openGraph:{type:"article"}});
export default function Page(){return <DoorGuideArticle section="guides" {...{title,description,path}} image="/assets/images/guides/swing-room-card.webp">
<p>An inswing entry door opens into the building; an outswing entry door opens toward the exterior. Left and right describe a different choice: the hinge position or hardware handing under an agreed convention. Specify both the swing direction and the viewing side before ordering.</p>
<h2>Use one viewpoint: outside looking in</h2>
<p>For the sketches below, stand outside and face the entrance. The cutaway walls and floor show the interior, with the observer outside in front of the doorway. Describe the hinges as left or right from that position, then say whether the leaf opens into the room or out toward the observer. The curved arrow shows the opening direction; each dark door leaf is pictured partly open.</p>
<div className={styles.diagramGrid}>{["outswing","inswing"].flatMap(swing=>["left","right"].map(side=><GuideFigure key={`${side}-${swing}`} src={`/assets/images/guides/${side}-${swing}-room.svg`} width={600} height={650} alt={`Cutaway room with ${side} hinge side viewed from outside; door opens ${swing === "inswing" ? "into" : "out of"} the building`} caption={`${side === "left" ? "Left" : "Right"} hinge side viewed from outside, ${swing}. Cutaway-room illustration, not to scale.`}/>))}</div>
<h2>What does “left-hand inswing door” mean?</h2>
<p>In an outside-view convention, the description means hinges on the observer’s left with the leaf opening into the home. It does not mean “the hand I use to pull the handle.” Suppliers and hardware schedules can use different handing labels, especially for reverse or outswing arrangements. Send the plan rather than relying on an LH or RH abbreviation alone.</p>
<h2>Inswing vs outswing: compare the available space</h2>
<div className={styles.tableWrap}><table><thead><tr><th>Check</th><th>Inswing</th><th>Outswing</th></tr></thead><tbody>
<tr><td>Swing space</td><td>Check furniture, circulation and finishes inside.</td><td>Check the exterior landing, approach and anything in the swing path.</td></tr>
<tr><td>Floor and threshold</td><td>Coordinate finished floor levels and the interior sweep.</td><td>Coordinate exterior levels, the threshold and weather exposure.</td></tr>
<tr><td>Hardware and frame</td><td>Confirm the proposed lock, closer and frame details.</td><td>Confirm those details for the outward-opening assembly.</td></tr>
<tr><td>Project requirements</td><td colSpan={2}>Ask the project designer or installer to confirm the permitted arrangement and required passage for the site.</td></tr>
</tbody></table></div>
<p>Neither direction alone proves that a door is more secure, weather resistant or suitable for a specific project. Those claims depend on the complete assembly and supporting evidence. Do not change an existing swing without reviewing its effect on the entrance layout.</p>
<h2>Double doors and fixed sidelights</h2>
<p>For <Link href="/products/double-entry-doors">double front doors</Link>, identify the active everyday leaf as viewed from outside. Show whether the other leaf opens and how much passage is needed with one or both leaves open. A <Link href="/products/front-doors-with-glass-and-sidelights">fixed sidelight</Link> is not a secondary opening leaf.</p>
<h2>A pivot door needs its own plan</h2>
<p>An offset pivot has a short tail that sweeps to the other side of its axis. Do not apply a side-hinge sketch to it unchanged. JMR pivot configurations use one opening leaf only. Mark the pivot position, intended movement and stops on the drawing; read the <Link href="/blog/pivot-door-vs-hinged-door">pivot versus hinged door comparison</Link> before deciding.</p>
<h2>Confirm the opening before production</h2>
<ol><li>Label the exterior and interior on a top-view sketch.</li><li>Mark the hinge or pivot side, handle side and intended open position.</li><li>Add opening dimensions, finished floor levels and nearby obstructions.</li><li>For a pair, identify the active leaf and secondary leaf.</li><li>Confirm the drawing with the supplier and installer before manufacture.</li></ol>
<p>Read <Link href="/blog/how-to-measure-an-entry-door">how to measure an entry door</Link>, choose a reference from <Link href="/door-designs">all door designs</Link>, and <Link href="/inquiry">send the sketch with your project country and model</Link>. For a selected model, use the inquiry link on its product page.</p>
<h2>Terminology reference</h2><p className={styles.sources}><a href="https://www.thermatru.com/globalassets/widen/retail/technical-documents/instructions/ttb_thingstoconsider.pdf">Therma-Tru’s entry-door ordering worksheet</a> states an outside-home viewpoint for handing and swing. The diagrams above are original three-dimensional schematics; final hardware handing follows the approved project schedule.</p>
</DoorGuideArticle>}
