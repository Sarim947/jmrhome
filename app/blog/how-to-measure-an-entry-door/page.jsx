import Link from "next/link";
import DoorGuideArticle,{GuideFigure} from "@/components/DoorGuideArticle";
import measureStyles from "./page.module.css";
import styles from "@/components/DoorGuideArticle.module.css";
import {createPageMetadata} from "@/lib/metadata";
const title="How to Measure an Entry Door: Slab, Frame and Rough Opening";
const description="Follow an illustrated entry door measurement guide for the slab, frame, rough opening and wall depth, with a practical site checklist.";
const path="/blog/how-to-measure-an-entry-door";
export const metadata=createPageMetadata({title,description,path,image:"/assets/images/guides/measurement-opening-card-v2.webp",openGraph:{type:"article"}});
export default function Page(){return <DoorGuideArticle section="guides" {...{title,description,path}} image="/assets/images/guides/measurement-opening-card-v2.webp">
<p>To measure a front door, first decide what will be replaced: the moving leaf alone, or the complete door and frame. Record the existing measurements and label what each measurement includes. An installer should confirm the opening before manufacturing dimensions are approved.</p>
<h2>1. Measure the bare opening at three positions</h2>
<p>Measure between the structural sides of the opening, not across the trim or the door leaf. Record the width at the top, middle and bottom, the height at the left, centre and right, and the wall depth at several positions. Keep every reading and label the units.</p>
<div className={measureStyles.measurementGrid}>
<GuideFigure width={518} height={843} src="/assets/images/guides/measure-opening-width-v2.webp" alt="Bare doorway with W1, W2 and W3 arrows measuring the clear structural opening horizontally at top, middle and bottom" caption="Width: measure from one inside edge of the structural opening to the other at three heights. Record W1, W2 and W3."/>
<GuideFigure width={518} height={843} src="/assets/images/guides/measure-opening-height-v2.webp" alt="Bare doorway with H1, H2 and H3 arrows from the identified floor datum to the underside of the structural head at left, centre and right" caption="Height: measure from the identified floor datum to the underside of the opening head at three positions. Record H1, H2 and H3."/>
<GuideFigure width={518} height={843} src="/assets/images/guides/measure-opening-depth-v2.webp" alt="Bare doorway reveal with D1, D2 and D3 short arrows across the wall depth, rather than across the clear doorway" caption="Wall depth: measure across the reveal from the outside wall finish to the inside wall finish. Record D1, D2 and D3."/>
</div>
<p>Highlight the smallest opening width and height for the initial fit review, and report both the smallest and largest wall depth. Keep all readings: these summaries are not the final manufacturing dimensions. Ask the installer to check level, plumb and diagonals, and photograph the tape endpoints.</p>
<p>If the finished floor or wall finishes are not installed, label the surfaces you measured and the proposed finish build-up. The height illustration assumes an identified finished-floor datum; do not silently mix it with a measurement from the structural floor.</p>
<p>On a replacement entrance, trim can conceal the rough opening. Identify measurements taken between visible surfaces as preliminary. Ask the installer to establish the hidden opening and any repairs.</p>
<h2>2. Keep slab, frame and opening dimensions separate</h2>
<div className={styles.tableWrap}><table><thead><tr><th>Measurement</th><th>What it describes</th><th>Record for the inquiry</th></tr></thead><tbody>
<tr><td>Door slab</td><td>The moving leaf, excluding the surrounding frame.</td><td>Width, height and thickness; photograph both faces.</td></tr>
<tr><td>Overall frame</td><td>The outside dimensions of the complete proposed frame.</td><td>Width and height, stating whether trim or fixed glass is included.</td></tr>
<tr><td>Rough opening</td><td>The structural opening receiving the frame.</td><td>Width and height at several positions, with the floor reference marked.</td></tr>
<tr><td>Clear passage</td><td>The usable space when the door is open.</td><td>The required passage and opening angle, rather than just leaf width.</td></tr>
</tbody></table></div>
<h2>3. Wall depth, frame position and casing</h2>
<p>The jamb is the side of the door frame. Measure its depth across the wall, rather than along the height of the doorway. Record the finished wall depth separately, including finishes that will remain. If finishes are not installed yet, identify the expected build-up and who will confirm it.</p>
<p>Frame depth and finished wall depth are separate measurements. The casing or trim detail determines how the frame meets the wall faces. Use these supplied installation sections to identify the intended junction, then confirm the selected profile, dimensions and fixing detail on the project drawing.</p>
<div className={measureStyles.casingGrid}>
{[
["standard","Standard",240,245],
["single-side","Single-Side Install",270,245],
["face-mounted","Face-Mounted",235,245],
["reveal-mounted","Reveal-Mounted",250,235],
["wrap-around","Wrap-Around",260,235],
["double-rebate","Double Rebate",235,235]
].map(([slug,label,width,height])=><figure key={slug} className={measureStyles.casingFigure}><img src={`/assets/images/guides/casing-${slug}-reference.webp`} width={width} height={height} loading="lazy" alt={`${label}: frame-to-wall and casing section from the supplied installation reference`}/></figure>)}
</div>
<p className={styles.sources}>Casing and frame-to-wall sections supplied for this guide. The selected system and approved drawing determine the installation detail.</p>
<h2>4. Mark the floor, glass and opening direction</h2>
<p>Write down whether the height starts at the structural floor, finished floor or an existing threshold. Show planned floor coverings and external paving. For <Link href="/products/double-entry-doors">double entry doors</Link>, mark the active leaf. For sidelights or a transom, draw each fixed panel separately and record the total opening as well as its proposed divisions.</p>
<p>Use the <Link href="/blog/entry-door-swing-and-handing">inswing, outswing and handing guide</Link> to describe the direction from outside. For a <Link href="/products/pivot-doors">pivot front door</Link>, also identify the pivot position and required passage. A large leaf does not give an equally large clear opening.</p>
<h2>5. Keep units explicit and allowances separate</h2>
<p>Write every measurement in millimetres or inches. One inch equals 25.4 mm: for example, 36 in converts to 914.4 mm. This is a unit conversion, not a recommended JMR door size. Keep the original reading when sending a conversion.</p>
<p>Use the JMR conventional deductions below only for the corresponding within-opening installation. Other frame positions, thresholds and fixing details may need different allowances. Agree the actual frame size and installation allowance on the project drawing.</p>
<section className={measureStyles.sop} aria-labelledby="opening-to-order-sop">
<h2 id="opening-to-order-sop">6. From rough opening to order: the measurement SOP</h2>
<ol className={measureStyles.sopSteps}>
<li><strong>Record the opening.</strong> Keep W1–W3, H1–H3 and D1–D3, units, diagonals and photographs. Label the measurements “Rough Opening” so they are not mistaken for a finished frame or door-leaf size.</li>
<li><strong>Confirm the finished surfaces.</strong> Identify the height datum, planned floor finishes and wall build-up. Resolve uneven or out-of-square openings with the installer before agreeing the effective installation opening.</li>
<li><strong>Choose the complete entrance and installation detail.</strong> Mark the opening direction, active leaf, fixed glazing, frame position, casing and threshold. These choices determine how the assembly fits the opening.</li>
<li><strong>Agree who calculates the frame size.</strong> Use one of the two routes below. Clearly state whether any installation allowance has already been deducted.</li>
<li><strong>Check the dimensioned drawing.</strong> Confirm the rough opening, outside-to-outside frame dimensions, installation gaps and floor or sill datum. Show the door leaf and required clear passage separately. For sidelights or a transom, check the complete assembly.</li>
<li><strong>Approve the order dimensions.</strong> The supplier and the person responsible for site measurement should resolve the dimensions before the drawing is approved for manufacture. Keep that approved revision with the order.</li>
</ol>
<div className={measureStyles.calculationRoutes}>
<div><h3>Route A — send the Rough Opening to the supplier</h3><p>Recommended if you are unsure about deductions. Send the original readings, site photographs, floor and wall details, and your chosen door model. Label them <strong>“Rough Opening — no deduction applied.”</strong> Ask the supplier to calculate the overall frame size and show the installation allowances on the drawing for your installer to check.</p></div>
<div><h3>Route B — calculate using the supplier’s confirmed allowances</h3><p>If you or your installer will deduct the fitting gaps, first obtain the allowances for the selected frame system and installation detail. Send the calculation and label the result <strong>“Overall frame dimensions — agreed deductions already applied.”</strong> Ask the supplier to verify it. Do not let the same allowance be deducted a second time.</p></div>
</div>
<div className={styles.note}>
<h3>JMR conventional fitting allowances</h3>
<p>For conventional within-opening installation, the standard deductions are:</p>
<ul><li><strong>Overall frame width = Rough Opening width − 20 mm (approximately 3/4 in).</strong></li><li><strong>Overall frame height = Rough Opening height − 10 mm (approximately 3/8 in).</strong></li></ul>
<p>These are total deductions: 20 mm across the full width and 10 mm from the full height, not an amount to deduct at each edge. Apply them once only. Confirm the gap distribution, finished-floor datum and threshold on the drawing. Inch equivalents are rounded to the nearest 1/8 in; the metric allowances remain 20 mm and 10 mm.</p>
</div>
<p><strong>For a frame installed within the opening:</strong> overall frame width = agreed installation opening width − left fitting gap − right fitting gap. Overall frame height = agreed installation opening height − top fitting gap − bottom fitting gap, using the same agreed height datum and threshold detail. The JMR conventional total deductions above apply to the standard within-opening detail; other systems and installation details require their own confirmed gap values.</p>
<p>Face-mounted frames and overlapping casing need their own section detail; do not apply a within-opening subtraction to them automatically. These calculations establish the overall frame size, not the door-leaf dimensions. The supplier derives the leaf size from the frame system.</p>
</section>
<h2>Send this measurement checklist</h2>
<ul><li>Project country and reference door model.</li><li>Width readings W1–W3, height readings H1–H3 and wall-depth readings D1–D3, with units and photographs showing the tape endpoints.</li><li>Existing slab and frame dimensions, and whether the frame stays.</li><li>Wall depth, proposed frame depth and floor datum.</li><li>Opening direction, active leaf, fixed glass and any required clear passage.</li></ul>
<p>For materials, ordering, minimum quantities and lead times, see the <Link href="/blog/custom-front-doors">custom front door ordering guide</Link>. Compare <Link href="/products/steel-entry-doors">steel front doors</Link> and <Link href="/products/modern-aluminum-front-doors">aluminum entry doors</Link>, then <Link href="/inquiry">send your measured sketch for a quotation</Link>. If you have selected a model, open its product page and use its inquiry button to include the reference.</p>
<h2>Measurement references</h2><p className={styles.sources}>For general terminology, see <a href="https://s3.amazonaws.com/thermatru-web-resources/learning/measuring.html">Therma-Tru’s measuring guide</a>. Its product-specific dimensions and installation details are not JMR manufacturing allowances. The measurement illustrations and inquiry checklist are prepared for this guide; the casing sections are from the supplied installation reference.</p>
</DoorGuideArticle>}
