from __future__ import annotations

from typing import Any

from pydantic import BaseModel, Field


class DateRange(BaseModel):
    start: str
    end: str


class AreaRequest(BaseModel):
    aoi: dict[str, Any] = Field(..., description="GeoJSON polygon or multipolygon geometry.")
    before: DateRange
    after: DateRange
    max_cloud_cover: float = 20.0


class FetchSentinelResponse(BaseModel):
    before_scene_id: str
    after_scene_id: str
    before_preview_url: str | None = None
    after_preview_url: str | None = None
    before_acquired: str
    after_acquired: str


class ChangeMetrics(BaseModel):
    total_change: float
    vegetation_change: float
    urban_change: float
    water_change: float
    change_intensity: float
    valid_pixels: int
    ndvi_before_mean: float
    ndvi_after_mean: float
    ndwi_before_mean: float
    ndwi_after_mean: float


class AnalyzeAreaResponse(BaseModel):
    metrics: ChangeMetrics
    before_scene_id: str
    after_scene_id: str
    before_preview_url: str | None = None
    after_preview_url: str | None = None
    vegetation_change_mask: list[list[float]]
    water_change_mask: list[list[float]]
    urban_change_mask: list[list[float]]


class AiInsightInput(BaseModel):
    NDVI_mean: float
    vegetation_change: float
    urban_change: float
    water_change: float
    change_intensity: float
    question: str | None = None


class AiInsightResponse(BaseModel):
    answer: str
