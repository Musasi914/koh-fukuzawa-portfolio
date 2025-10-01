import { BufferGeometry, Float32BufferAttribute } from "three";

/**
 * ポイントジオメトリを生成する
 * @param pointCount - 生成するポイントの数
 * @param squareSize - 正方形のサイズ（オフセット計算に使用）
 * @returns BufferGeometry
 */
export function createPointGeometry(
  pointCount: number,
  squareSize: number
): BufferGeometry {
  const geometry = new BufferGeometry();

  // バッファ配列の初期化
  const positions = new Float32Array(pointCount * 3);
  const aProgress = new Float32Array(pointCount);
  const aOffset = new Float32Array(pointCount * 2);
  const aProgressSpeed = new Float32Array(pointCount);

  // 各ポイントの属性を設定
  for (let i = 0; i < pointCount; i++) {
    // 位置: XZ平面にランダムに配置、Y座標は固定
    positions[i * 3] = (Math.random() - 0.5) * 120;
    positions[i * 3 + 1] = 25;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 120;

    // 進行度: 0〜1のランダム値
    aProgress[i] = Math.random();

    // 進行速度: 0.1〜1.1のランダム値
    aProgressSpeed[i] = Math.random() + 0.1;

    // オフセット: 正方形サイズに基づくランダムオフセット
    aOffset[i * 2] = ((Math.random() - 0.5) * squareSize) / 3;
    aOffset[i * 2 + 1] = ((Math.random() - 0.5) * squareSize) / 3;
  }

  // 属性をジオメトリに設定
  geometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
  geometry.setAttribute("aProgress", new Float32BufferAttribute(aProgress, 1));
  geometry.setAttribute("aOffset", new Float32BufferAttribute(aOffset, 2));
  geometry.setAttribute(
    "aProgressSpeed",
    new Float32BufferAttribute(aProgressSpeed, 1)
  );

  return geometry;
}
